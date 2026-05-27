package com.smartexpense.tracker.repository;

import com.smartexpense.tracker.entity.UserActivity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserActivityRepository extends JpaRepository<UserActivity, Long> {

    List<UserActivity> findAllByOrderByCreatedAtDesc();

    List<UserActivity> findByUserIdOrderByCreatedAtDesc(Long userId);
}