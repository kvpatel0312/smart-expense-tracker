package com.smartexpense.tracker.service;

import com.smartexpense.tracker.dto.ExpenseRequest;
import com.smartexpense.tracker.dto.ExpenseResponse;
import com.smartexpense.tracker.entity.Category;
import com.smartexpense.tracker.entity.Expense;
import com.smartexpense.tracker.entity.User;
import com.smartexpense.tracker.repository.CategoryRepository;
import com.smartexpense.tracker.repository.ExpenseRepository;
import com.smartexpense.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.smartexpense.tracker.dto.CategorySummaryResponse;
import com.smartexpense.tracker.dto.MonthlySummaryResponse;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final ActivityService activityService;

    public ExpenseResponse createExpense(String email, ExpenseRequest request) {

        User user = getUserByEmail(email);

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        Expense expense = Expense.builder()
                .user(user)
                .category(category)
                .title(request.getTitle())
                .amount(request.getAmount())
                .expenseDate(request.getExpenseDate())
                .description(request.getDescription())
                .build();

        Expense savedExpense = expenseRepository.save(expense);

        activityService.logActivity(
                user,
                "CREATE_EXPENSE",
                user.getFullName() + " added expense: " + savedExpense.getTitle()
        );

        return mapToResponse(savedExpense);
    }

    public List<ExpenseResponse> getMyExpenses(String email) {

        User user = getUserByEmail(email);

        return expenseRepository.findByUserIdOrderByExpenseDateDesc(user.getId())
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public List<ExpenseResponse> searchMyExpenses(String email, String query) {

        User user = getUserByEmail(email);

        return expenseRepository.searchUserExpenses(user.getId(), query)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public ExpenseResponse updateExpense(String email, Long expenseId, ExpenseRequest request) {

        User user = getUserByEmail(email);

        Expense expense = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        if (!expense.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not allowed to update this expense");
        }

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        expense.setTitle(request.getTitle());
        expense.setCategory(category);
        expense.setAmount(request.getAmount());
        expense.setExpenseDate(request.getExpenseDate());
        expense.setDescription(request.getDescription());

        Expense updatedExpense = expenseRepository.save(expense);

        activityService.logActivity(
                user,
                "UPDATE_EXPENSE",
                user.getFullName() + " updated expense: " + updatedExpense.getTitle()
        );

        return mapToResponse(updatedExpense);
    }

    public void deleteExpense(String email, Long expenseId) {

        User user = getUserByEmail(email);

        Expense expense = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        if (!expense.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not allowed to delete this expense");
        }

        String title = expense.getTitle();

        expenseRepository.delete(expense);

        activityService.logActivity(
                user,
                "DELETE_EXPENSE",
                user.getFullName() + " deleted expense: " + title
        );
    }

    public List<CategorySummaryResponse> getCategorySummary(String email) {

        User user = getUserByEmail(email);

        return expenseRepository.getCategorySummary(user.getId())
                .stream()
                .map(row -> new CategorySummaryResponse(
                        (String) row[0],
                        (java.math.BigDecimal) row[1]
                ))
                .toList();
    }

    public List<MonthlySummaryResponse> getMonthlySummary(String email) {

        User user = getUserByEmail(email);

        return expenseRepository.getMonthlySummary(user.getId())
                .stream()
                .map(row -> new MonthlySummaryResponse(
                        ((Number) row[0]).intValue(),
                        ((Number) row[1]).intValue(),
                        (java.math.BigDecimal) row[2]
                ))
                .toList();
    }

    private User getUserByEmail(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private ExpenseResponse mapToResponse(Expense expense) {

        return new ExpenseResponse(
                expense.getId(),
                expense.getTitle(),
                expense.getCategory().getId(),
                expense.getCategory().getName(),
                expense.getAmount(),
                expense.getExpenseDate(),
                expense.getDescription(),
                expense.getCreatedAt(),
                expense.getUpdatedAt()
        );
    }
}