package com.splitly.service;

import com.splitly.balance.BalanceCalculationService;
import com.splitly.dto.BalanceDto;
import com.splitly.dto.FinancialSummaryDto;
import com.splitly.dto.GroupFinancialBreakdownDto;
import com.splitly.exception.ResourceNotFoundException;
import com.splitly.exception.UnauthorizedException;
import com.splitly.model.Group;
import com.splitly.model.MemberStatus;
import com.splitly.model.User;
import com.splitly.repository.GroupMemberRepository;
import com.splitly.repository.GroupRepository;
import com.splitly.util.AuthUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserFinancialService {

    private final AuthUtil authUtil;
    private final GroupRepository groupRepository;
    private final GroupMemberRepository memberRepository;
    private final BalanceCalculationService balanceCalculationService;

    public FinancialSummaryDto getFinancialSummary(Long groupId) {
        User current = authUtil.getCurrentUser();
        List<Group> groups = groupRepository.findGroupsByUserId(current.getId(), MemberStatus.ACCEPTED);

        if (groupId != null) {
            if (!memberRepository.existsByGroupIdAndUserIdAndStatus(groupId, current.getId(), MemberStatus.ACCEPTED)) {
                throw new UnauthorizedException("You are not a member of this group");
            }
            groups = groups.stream()
                    .filter(g -> g.getId().equals(groupId))
                    .toList();
            if (groups.isEmpty()) {
                throw new ResourceNotFoundException("Group", groupId);
            }
        }

        BigDecimal mySpend = BigDecimal.ZERO;
        BigDecimal myShare = BigDecimal.ZERO;
        BigDecimal toReceive = BigDecimal.ZERO;
        BigDecimal iOwe = BigDecimal.ZERO;
        List<GroupFinancialBreakdownDto> breakdowns = new ArrayList<>();

        for (Group group : groups) {
            BalanceDto mine = balanceCalculationService.calculateGroupBalances(group.getId()).stream()
                    .filter(b -> b.userId.equals(current.getId()))
                    .findFirst()
                    .orElse(null);

            if (mine == null) continue;

            BigDecimal paid = nz(mine.totalPaid);
            BigDecimal owed = nz(mine.totalOwed);
            BigDecimal net = nz(mine.netBalance);
            BigDecimal recv = net.signum() > 0 ? net : BigDecimal.ZERO;
            BigDecimal owe = net.signum() < 0 ? net.negate() : BigDecimal.ZERO;

            mySpend = mySpend.add(paid);
            myShare = myShare.add(owed);
            toReceive = toReceive.add(recv);
            iOwe = iOwe.add(owe);

            breakdowns.add(GroupFinancialBreakdownDto.builder()
                    .groupId(group.getId())
                    .groupName(group.getGroupName())
                    .mySpend(paid)
                    .myShare(owed)
                    .toReceive(recv)
                    .iOwe(owe)
                    .netBalance(net)
                    .netOutstanding(recv.subtract(owe))
                    .build());
        }

        return FinancialSummaryDto.builder()
                .mySpend(mySpend)
                .myShare(myShare)
                .toReceive(toReceive)
                .iOwe(iOwe)
                .netBalance(toReceive.subtract(iOwe))
                .netOutstanding(toReceive.subtract(iOwe))
                .groupBreakdown(breakdowns)
                .build();
    }

    private static BigDecimal nz(BigDecimal v) {
        return v != null ? v : BigDecimal.ZERO;
    }
}
