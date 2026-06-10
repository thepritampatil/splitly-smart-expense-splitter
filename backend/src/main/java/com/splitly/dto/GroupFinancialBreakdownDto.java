package com.splitly.dto;

import lombok.*;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GroupFinancialBreakdownDto {
    public Long groupId;
    public String groupName;
    public BigDecimal mySpend;
    public BigDecimal myShare;
    public BigDecimal toReceive;
    public BigDecimal iOwe;
    public BigDecimal netBalance;
    public BigDecimal netOutstanding;
}
