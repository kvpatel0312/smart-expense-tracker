package com.smartexpense.tracker.service;

import com.smartexpense.tracker.dto.UpdateUserRequest;
import com.smartexpense.tracker.dto.UserResponse;
import com.smartexpense.tracker.entity.AccountStatus;
import com.smartexpense.tracker.entity.User;
import com.smartexpense.tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final ActivityService activityService;

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public UserResponse updateUser(Long id, UpdateUserRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getRole() != null) {
            user.setRole(request.getRole());
        }

        if (request.getStatus() != null) {
            user.setStatus(request.getStatus());
        }

        User updatedUser = userRepository.save(user);

        activityService.logActivity(
                updatedUser,
                "UPDATE_USER",
                "Admin updated user account: " + updatedUser.getEmail()
        );

        return mapToResponse(updatedUser);
    }

    public void deactivateUser(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setStatus(AccountStatus.INACTIVE);
        userRepository.save(user);

        activityService.logActivity(
                user,
                "DEACTIVATE_USER",
                "Admin deactivated user account: " + user.getEmail()
        );
    }

    private UserResponse mapToResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                user.getStatus(),
                user.getCreatedAt(),
                user.getUpdatedAt()
        );
    }
}