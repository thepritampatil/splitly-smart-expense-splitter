package com.splitly.dto;

import lombok.*;

import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FinancialSummaryDto {
    /** Sum of amounts paid by current user across scope */
    public BigDecimal mySpend;
    /** Sum of participant shares owed by current user */
    public BigDecimal myShare;
    /** Sum of positive net balances (money owed to user) */
    public BigDecimal toReceive;
    /** Sum of negative net balances (money user owes) */
    public BigDecimal iOwe;
    /** toReceive - iOwe */
    public BigDecimal netBalance;
    public BigDecimal netOutstanding;
    /** Optional per-group breakdown */
    public List<GroupFinancialBreakdownDto> groupBreakdown;
}
