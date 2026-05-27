package com.smartexpense.tracker.service;

import com.smartexpense.tracker.dto.ActivityResponse;
import com.smartexpense.tracker.entity.User;
import com.smartexpense.tracker.entity.UserActivity;
import com.smartexpense.tracker.repository.UserActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ActivityService {

    private final UserActivityRepository userActivityRepository;

    public void logActivity(User user, String action, String details) {
        UserActivity activity = UserActivity.builder()
                .user(user)
                .action(action)
                .details(details)
                .build();

        userActivityRepository.save(activity);
    }

    public List<ActivityResponse> getAllActivities() {
        return userActivityRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private ActivityResponse mapToResponse(UserActivity activity) {

        User user = activity.getUser();

        return new ActivityResponse(
                activity.getId(),
                user != null ? user.getId() : null,
                user != null ? user.getFullName() : "Deleted User",
                user != null ? user.getEmail() : "N/A",
                activity.getAction(),
                activity.getDetails(),
                activity.getCreatedAt()
        );
    }
}