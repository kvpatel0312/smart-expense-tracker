package com.smartexpense.tracker.repository;

import com.smartexpense.tracker.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserIdOrderByExpenseDateDesc(Long userId);

    @Query("""
           SELECT e FROM Expense e
           WHERE e.user.id = :userId
             AND (
                LOWER(e.title) LIKE LOWER(CONCAT('%', :query, '%'))
                OR LOWER(e.description) LIKE LOWER(CONCAT('%', :query, '%'))
                OR LOWER(e.category.name) LIKE LOWER(CONCAT('%', :query, '%'))
             )
           ORDER BY e.expenseDate DESC
           """)
    List<Expense> searchUserExpenses(Long userId, String query);

    @Query("""
           SELECT e.category.name, SUM(e.amount)
           FROM Expense e
           WHERE e.user.id = :userId
           GROUP BY e.category.name
           """)
    List<Object[]> getCategorySummary(Long userId);

    @Query("""
           SELECT FUNCTION('YEAR', e.expenseDate), FUNCTION('MONTH', e.expenseDate), SUM(e.amount)
           FROM Expense e
           WHERE e.user.id = :userId
           GROUP BY FUNCTION('YEAR', e.expenseDate), FUNCTION('MONTH', e.expenseDate)
           ORDER BY FUNCTION('YEAR', e.expenseDate), FUNCTION('MONTH', e.expenseDate)
           """)
    List<Object[]> getMonthlySummary(Long userId);
}