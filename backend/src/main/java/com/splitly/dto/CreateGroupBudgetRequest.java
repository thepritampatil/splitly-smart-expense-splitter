package com.splitly.dto;

import com.splitly.model.BudgetPeriodType;
import com.splitly.model.ExpenseCategory;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateGroupBudgetRequest {

    @NotBlank(message = "Budget name is required")
    @Size(max = 50, message = "Budget name must be at most 50 characters")
    public String name;

    @NotNull(message = "Budget amount is required")
    @DecimalMin(value = "1.00", message = "Budget amount must be at least ₹1")
    @DecimalMax(value = "99999999.99", message = "Budget amount is too large")
    public BigDecimal amount;

    @NotNull(message = "Period type is required")
    public BudgetPeriodType periodType;

    @NotNull(message = "Start date is required")
    public LocalDate startDate;

    @NotNull(message = "End date is required")
    public LocalDate endDate;

    /** Optional: if present, budget tracks only this category */
    public ExpenseCategory category;
}
