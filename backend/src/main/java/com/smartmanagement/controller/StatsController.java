package com.smartmanagement.controller;

import com.smartmanagement.repository.UserRepository;
import com.smartmanagement.repository.RecordRepository;
import com.smartmanagement.repository.ActivityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/stats")
public class StatsController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RecordRepository recordRepository;

    @Autowired
    private ActivityRepository activityRepository;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Long> getAdminStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalRecords", recordRepository.count());
        stats.put("totalActivities", activityRepository.count());
        return stats;
    }
}
