package com.smartexpense.tracker.dto;

import com.smartexpense.tracker.entity.AccountStatus;
import com.smartexpense.tracker.entity.Role;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateUserRequest {

    private Role role;

    private AccountStatus status;
}