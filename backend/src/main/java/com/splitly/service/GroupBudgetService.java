package com.splitly.service;

import com.splitly.balance.BalanceCalculationService;
import com.splitly.dto.CreateGroupBudgetRequest;
import com.splitly.dto.GroupBudgetDto;
import com.splitly.exception.BadRequestException;
import com.splitly.exception.ResourceNotFoundException;
import com.splitly.exception.UnauthorizedException;
import com.splitly.model.*;
import com.splitly.repository.*;
import com.splitly.util.AuthUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class GroupBudgetService {

    private final GroupBudgetRepository budgetRepository;
    private final GroupRepository groupRepository;
    private final GroupMemberRepository memberRepository;
    private final ExpenseRepository expenseRepository;
    private final AuthUtil authUtil;
    private final BalanceCalculationService balanceCalculationService;

    public List<GroupBudgetDto> getBudgetsForGroup(Long groupId) {
        User current = authUtil.getCurrentUser();
        balanceCalculationService.verifyMember(groupId, current.getId());
        return budgetRepository.findByGroupId(groupId)
                .stream()
                .map(b -> enrichWithSpend(b))
                .collect(Collectors.toList());
    }

    public GroupBudgetDto getBudget(Long groupId, Long budgetId) {
        User current = authUtil.getCurrentUser();
        balanceCalculationService.verifyMember(groupId, current.getId());
        GroupBudget budget = loadAndVerifyGroup(budgetId, groupId);
        return enrichWithSpend(budget);
    }

    @Transactional
    public GroupBudgetDto createBudget(Long groupId, CreateGroupBudgetRequest req) {
        User current = authUtil.getCurrentUser();
        balanceCalculationService.verifyMember(groupId, current.getId());
        validateDateRange(req.startDate, req.endDate);

        Group group = groupRepository.findById(groupId)
                .orElseThrow(() -> new ResourceNotFoundException("Group", groupId));

        GroupBudget budget = GroupBudget.builder()
                .group(group)
                .createdBy(current)
                .name(req.name)
                .amount(req.amount)
                .category(req.category)
                .periodType(req.periodType)
                .startDate(req.startDate)
                .endDate(req.endDate)
                .build();

        budget = budgetRepository.save(budget);
        log.info("Budget {} created for group {}", budget.getId(), groupId);
        return enrichWithSpend(budget);
    }

    @Transactional
    public GroupBudgetDto updateBudget(Long groupId, Long budgetId, CreateGroupBudgetRequest req) {
        User current = authUtil.getCurrentUser();
        balanceCalculationService.verifyMember(groupId, current.getId());
        validateDateRange(req.startDate, req.endDate);

        GroupBudget budget = loadAndVerifyGroup(budgetId, groupId);
        // Only creator or group ADMIN may edit
        boolean isAdmin = memberRepository.findByGroupIdAndUserId(groupId, current.getId())
                .map(m -> m.getRole() == MemberRole.ADMIN)
                .orElse(false);
        if (!budget.getCreatedBy().getId().equals(current.getId()) && !isAdmin) {
            throw new UnauthorizedException("Only the budget creator or group admin can edit this budget");
        }

        budget.setName(req.name);
        budget.setAmount(req.amount);
        budget.setCategory(req.category);
        budget.setPeriodType(req.periodType);
        budget.setStartDate(req.startDate);
        budget.setEndDate(req.endDate);
        budget.setUpdatedAt(LocalDateTime.now());
        budget = budgetRepository.save(budget);
        return enrichWithSpend(budget);
    }

    @Transactional
    public void deleteBudget(Long groupId, Long budgetId) {
        User current = authUtil.getCurrentUser();
        balanceCalculationService.verifyMember(groupId, current.getId());

        GroupBudget budget = loadAndVerifyGroup(budgetId, groupId);
        boolean isAdmin = memberRepository.findByGroupIdAndUserId(groupId, current.getId())
                .map(m -> m.getRole() == MemberRole.ADMIN)
                .orElse(false);
        if (!budget.getCreatedBy().getId().equals(current.getId()) && !isAdmin) {
            throw new UnauthorizedException("Only the budget creator or group admin can delete this budget");
        }
        budgetRepository.delete(budget);
        log.info("Budget {} deleted from group {}", budgetId, groupId);
    }

    // ---- helpers ----

    private GroupBudget loadAndVerifyGroup(Long budgetId, Long groupId) {
        GroupBudget budget = budgetRepository.findById(budgetId)
                .orElseThrow(() -> new ResourceNotFoundException("Budget", budgetId));
        if (!budget.getGroup().getId().equals(groupId)) {
            throw new UnauthorizedException("Budget does not belong to this group");
        }
        return budget;
    }

    /**
     * Calculate actual spending within the budget period from the source of truth
     * (the expense table). Settlements are never counted — they are transfers,
     * not new costs. Only expenses whose createdAt falls within [startDate, endDate]
     * (inclusive, full day) are included.
     */
    private BigDecimal calculateSpent(GroupBudget budget) {
        LocalDateTime from = budget.getStartDate().atStartOfDay();
        LocalDateTime to = budget.getEndDate().atTime(LocalTime.MAX);

        List<Expense> expenses = expenseRepository.findByGroupIdAndDateRange(
                budget.getGroup().getId(), from, to);

        return expenses.stream()
                .filter(e -> budget.getCategory() == null
                             || e.getCategory() == budget.getCategory())
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    private GroupBudgetDto enrichWithSpend(GroupBudget budget) {
        BigDecimal spent = calculateSpent(budget);
        return GroupBudgetDto.from(budget, spent);
    }

    private void validateDateRange(LocalDate start, LocalDate end) {
        if (start == null || end == null) {
            throw new BadRequestException("Start date and end date are required");
        }
        if (!end.isAfter(start)) {
            throw new BadRequestException("End date must be after start date");
        }
    }
}
