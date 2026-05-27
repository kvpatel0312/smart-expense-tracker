package com.smartexpense.tracker.controller;

import com.smartexpense.tracker.dto.ExpenseRequest;
import com.smartexpense.tracker.dto.ExpenseResponse;
import com.smartexpense.tracker.service.ExpenseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ExpenseController {

    private final ExpenseService expenseService;

    @PostMapping
    public ResponseEntity<ExpenseResponse> createExpense(
            Authentication authentication,
            @Valid @RequestBody ExpenseRequest request
    ) {
        return ResponseEntity.ok(
                expenseService.createExpense(authentication.getName(), request)
        );
    }

    @GetMapping
    public ResponseEntity<List<ExpenseResponse>> getMyExpenses(Authentication authentication) {
        return ResponseEntity.ok(
                expenseService.getMyExpenses(authentication.getName())
        );
    }

    @GetMapping("/search")
    public ResponseEntity<List<ExpenseResponse>> searchMyExpenses(
            Authentication authentication,
            @RequestParam String query
    ) {
        return ResponseEntity.ok(
                expenseService.searchMyExpenses(authentication.getName(), query)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExpenseResponse> updateExpense(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody ExpenseRequest request
    ) {
        return ResponseEntity.ok(
                expenseService.updateExpense(authentication.getName(), id, request)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExpense(
            Authentication authentication,
            @PathVariable Long id
    ) {
        expenseService.deleteExpense(authentication.getName(), id);
        return ResponseEntity.ok("Expense deleted successfully");
    }

    @GetMapping("/summary/category")
    public ResponseEntity<?> getCategorySummary(Authentication authentication) {
        return ResponseEntity.ok(
                expenseService.getCategorySummary(authentication.getName())
        );
    }

    @GetMapping("/summary/monthly")
    public ResponseEntity<?> getMonthlySummary(Authentication authentication) {
        return ResponseEntity.ok(
                expenseService.getMonthlySummary(authentication.getName())
        );
    }
}