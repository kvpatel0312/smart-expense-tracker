package com.smartexpense.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@AllArgsConstructor
public class MonthlySummaryResponse {

    private Integer year;
    private Integer month;
    private BigDecimal totalAmount;
}