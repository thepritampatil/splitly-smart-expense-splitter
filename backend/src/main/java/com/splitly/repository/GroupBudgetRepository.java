package com.splitly.repository;

import com.splitly.model.GroupBudget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface GroupBudgetRepository extends JpaRepository<GroupBudget, Long> {

    @Query("SELECT b FROM GroupBudget b WHERE b.group.id = :groupId ORDER BY b.startDate DESC")
    List<GroupBudget> findByGroupId(Long groupId);

    /**
     * Find budgets active on a given date (used for overlap checks and current period).
     */
    @Query("SELECT b FROM GroupBudget b WHERE b.group.id = :groupId " +
           "AND b.startDate <= :date AND b.endDate >= :date")
    List<GroupBudget> findActiveOnDate(Long groupId, LocalDate date);
}
