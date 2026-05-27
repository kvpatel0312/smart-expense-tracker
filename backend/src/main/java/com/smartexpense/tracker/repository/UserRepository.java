package com.smartexpense.tracker.repository;

import com.smartexpense.tracker.entity.AccountStatus;
import com.smartexpense.tracker.entity.Role;
import com.smartexpense.tracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRole(Role role);

    List<User> findByStatus(AccountStatus status);
}