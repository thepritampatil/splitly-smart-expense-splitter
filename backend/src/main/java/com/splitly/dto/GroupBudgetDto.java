package com.splitly.dto;

import com.splitly.model.BudgetPeriodType;
import com.splitly.model.ExpenseCategory;
import com.splitly.model.GroupBudget;
import lombok.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GroupBudgetDto {
    public Long id;
    public Long groupId;
    public String groupName;
    public UserDto createdBy;
    public BigDecimal amount;
    public String category;          // null = all categories
    public BudgetPeriodType periodType;
    public LocalDate startDate;
    public LocalDate endDate;
    public String name;
    public LocalDateTime createdAt;
    public LocalDateTime updatedAt;

    // Computed at query time
    public BigDecimal spentAmount;
    public BigDecimal remainingAmount;
    public int percentUsed;           // 0–100+
    public boolean overBudget;
    public boolean nearLimit;         // >= 80%

    public static GroupBudgetDto from(GroupBudget b, BigDecimal spent) {
        BigDecimal remaining = b.getAmount().subtract(spent).max(BigDecimal.ZERO);
        int pct = b.getAmount().compareTo(BigDecimal.ZERO) == 0
                ? 0
                : spent.multiply(BigDecimal.valueOf(100))
                       .divide(b.getAmount(), 0, RoundingMode.HALF_UP)
                       .intValue();
        return GroupBudgetDto.builder()
                .id(b.getId())
                .groupId(b.getGroup().getId())
                .groupName(b.getGroup().getGroupName())
                .createdBy(UserDto.from(b.getCreatedBy()))
                .amount(b.getAmount())
                .category(b.getCategory() != null ? b.getCategory().name() : null)
                .periodType(b.getPeriodType())
                .startDate(b.getStartDate())
                .endDate(b.getEndDate())
                .name(b.getName())
                .createdAt(b.getCreatedAt())
                .updatedAt(b.getUpdatedAt())
                .spentAmount(spent)
                .remainingAmount(remaining)
                .percentUsed(pct)
                .overBudget(pct > 100)
                .nearLimit(pct >= 80)
                .build();
    }
}
