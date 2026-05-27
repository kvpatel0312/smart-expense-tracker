package com.smartexpense.tracker.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class ActivityResponse {

    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private String action;
    private String details;
    private LocalDateTime createdAt;
}