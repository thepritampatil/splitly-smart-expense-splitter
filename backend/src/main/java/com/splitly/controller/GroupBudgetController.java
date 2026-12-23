package com.splitly.controller;

import com.splitly.dto.CreateGroupBudgetRequest;
import com.splitly.dto.GroupBudgetDto;
import com.splitly.service.GroupBudgetService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/groups/{groupId}/budgets")
@RequiredArgsConstructor
public class GroupBudgetController {

    private final GroupBudgetService budgetService;

    @GetMapping
    public ResponseEntity<List<GroupBudgetDto>> getBudgets(@PathVariable Long groupId) {
        return ResponseEntity.ok(budgetService.getBudgetsForGroup(groupId));
    }

    @GetMapping("/{budgetId}")
    public ResponseEntity<GroupBudgetDto> getBudget(
            @PathVariable Long groupId,
            @PathVariable Long budgetId) {
        return ResponseEntity.ok(budgetService.getBudget(groupId, budgetId));
    }

    @PostMapping
    public ResponseEntity<GroupBudgetDto> createBudget(
            @PathVariable Long groupId,
            @Valid @RequestBody CreateGroupBudgetRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(budgetService.createBudget(groupId, req));
    }

    @PutMapping("/{budgetId}")
    public ResponseEntity<GroupBudgetDto> updateBudget(
            @PathVariable Long groupId,
            @PathVariable Long budgetId,
            @Valid @RequestBody CreateGroupBudgetRequest req) {
        return ResponseEntity.ok(budgetService.updateBudget(groupId, budgetId, req));
    }

    @DeleteMapping("/{budgetId}")
    public ResponseEntity<Void> deleteBudget(
            @PathVariable Long groupId,
            @PathVariable Long budgetId) {
        budgetService.deleteBudget(groupId, budgetId);
        return ResponseEntity.noContent().build();
    }
}
