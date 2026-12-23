package com.splitly.service;

import com.splitly.balance.BalanceCalculationService;
import com.splitly.dto.CreateGroupBudgetRequest;
import com.splitly.dto.GroupBudgetDto;
import com.splitly.exception.BadRequestException;
import com.splitly.exception.UnauthorizedException;
import com.splitly.model.*;
import com.splitly.repository.*;
import com.splitly.util.AuthUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

class GroupBudgetServiceTest {

    @Mock GroupBudgetRepository budgetRepository;
    @Mock GroupRepository groupRepository;
    @Mock GroupMemberRepository memberRepository;
    @Mock ExpenseRepository expenseRepository;
    @Mock AuthUtil authUtil;
    @Mock BalanceCalculationService balanceCalculationService;

    GroupBudgetService service;

    User user;
    Group group;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        service = new GroupBudgetService(
                budgetRepository, groupRepository, memberRepository,
                expenseRepository, authUtil, balanceCalculationService
        );

        user = new User();
        user.setId(1L);
        user.setFullName("Alice");
        user.setEmail("alice@test.com");
        user.setPassword("hashed");

        group = new Group();
        group.setId(10L);
        group.setGroupName("Trip to Goa");
        group.setType(GroupType.TRIP);
        group.setCreatedBy(user);
        group.setArchived(false);

        when(authUtil.getCurrentUser()).thenReturn(user);
        doNothing().when(balanceCalculationService).verifyMember(anyLong(), anyLong());
    }

    @Test
    void createBudget_validRequest_returnsDtoWithZeroSpend() {
        when(groupRepository.findById(10L)).thenReturn(Optional.of(group));
        when(expenseRepository.findByGroupIdAndDateRange(anyLong(), any(), any()))
                .thenReturn(List.of());

        GroupBudget saved = GroupBudget.builder()
                .id(1L).group(group).createdBy(user)
                .name("Month Budget").amount(new BigDecimal("5000.00"))
                .periodType(BudgetPeriodType.MONTHLY)
                .startDate(LocalDate.of(2026, 10, 1))
                .endDate(LocalDate.of(2026, 10, 31))
                .build();
        when(budgetRepository.save(any())).thenReturn(saved);

        CreateGroupBudgetRequest req = new CreateGroupBudgetRequest();
        req.name = "Month Budget";
        req.amount = new BigDecimal("5000.00");
        req.periodType = BudgetPeriodType.MONTHLY;
        req.startDate = LocalDate.of(2026, 10, 1);
        req.endDate = LocalDate.of(2026, 10, 31);

        GroupBudgetDto dto = service.createBudget(10L, req);

        assertEquals(BigDecimal.ZERO, dto.spentAmount);
        assertEquals(new BigDecimal("5000.00"), dto.amount);
        assertEquals(0, dto.percentUsed);
        assertFalse(dto.overBudget);
    }

    @Test
    void createBudget_endBeforeStart_throws() {
        CreateGroupBudgetRequest req = new CreateGroupBudgetRequest();
        req.name = "Bad";
        req.amount = new BigDecimal("1000");
        req.periodType = BudgetPeriodType.CUSTOM;
        req.startDate = LocalDate.of(2026, 10, 31);
        req.endDate   = LocalDate.of(2026, 10, 1);   // reversed

        assertThrows(BadRequestException.class,
                () -> service.createBudget(10L, req));
    }

    @Test
    void getBudget_spentCalculatedFromExpenses() {
        Expense e1 = new Expense();
        e1.setAmount(new BigDecimal("1200.00"));
        e1.setCategory(ExpenseCategory.FOOD);
        e1.setParticipants(List.of());

        when(expenseRepository.findByGroupIdAndDateRange(anyLong(), any(), any()))
                .thenReturn(List.of(e1));

        GroupBudget budget = GroupBudget.builder()
                .id(2L).group(group).createdBy(user)
                .name("Oct").amount(new BigDecimal("5000.00"))
                .periodType(BudgetPeriodType.MONTHLY)
                .startDate(LocalDate.of(2026, 10, 1))
                .endDate(LocalDate.of(2026, 10, 31))
                .build();
        when(budgetRepository.findById(2L)).thenReturn(Optional.of(budget));

        GroupBudgetDto dto = service.getBudget(10L, 2L);

        assertEquals(new BigDecimal("1200.00"), dto.spentAmount);
        assertEquals(24, dto.percentUsed);
        assertFalse(dto.nearLimit);
        assertFalse(dto.overBudget);
    }

    @Test
    void getBudget_overBudget_flagsCorrectly() {
        Expense e1 = new Expense();
        e1.setAmount(new BigDecimal("6000.00"));
        e1.setCategory(ExpenseCategory.TRAVEL);
        e1.setParticipants(List.of());

        when(expenseRepository.findByGroupIdAndDateRange(anyLong(), any(), any()))
                .thenReturn(List.of(e1));

        GroupBudget budget = GroupBudget.builder()
                .id(3L).group(group).createdBy(user)
                .name("Trip").amount(new BigDecimal("5000.00"))
                .periodType(BudgetPeriodType.CUSTOM)
                .startDate(LocalDate.of(2026, 10, 1))
                .endDate(LocalDate.of(2026, 10, 31))
                .build();
        when(budgetRepository.findById(3L)).thenReturn(Optional.of(budget));

        GroupBudgetDto dto = service.getBudget(10L, 3L);

        assertTrue(dto.overBudget);
        assertTrue(dto.nearLimit);
    }

    @Test
    void deleteBudget_byNonCreatorNonAdmin_throws() {
        User otherUser = new User();
        otherUser.setId(99L);
        otherUser.setFullName("Bob");
        otherUser.setEmail("bob@test.com");
        otherUser.setPassword("hashed");

        when(authUtil.getCurrentUser()).thenReturn(otherUser);

        GroupMember member = new GroupMember();
        member.setRole(MemberRole.MEMBER);
        when(memberRepository.findByGroupIdAndUserId(10L, 99L)).thenReturn(Optional.of(member));

        GroupBudget budget = GroupBudget.builder()
                .id(4L).group(group).createdBy(user)  // created by alice, not bob
                .name("Budget").amount(new BigDecimal("1000"))
                .periodType(BudgetPeriodType.MONTHLY)
                .startDate(LocalDate.of(2026, 10, 1))
                .endDate(LocalDate.of(2026, 10, 31))
                .build();
        when(budgetRepository.findById(4L)).thenReturn(Optional.of(budget));
        when(expenseRepository.findByGroupIdAndDateRange(anyLong(), any(), any()))
                .thenReturn(List.of());

        assertThrows(UnauthorizedException.class,
                () -> service.deleteBudget(10L, 4L));
    }
}
