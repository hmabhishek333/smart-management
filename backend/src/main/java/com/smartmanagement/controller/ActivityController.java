package com.smartmanagement.controller;

import com.smartmanagement.entity.Activity;
import com.smartmanagement.service.ActivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activities")
public class ActivityController {
    @Autowired
    private ActivityService activityService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('OPERATOR')")
    public List<Activity> getAllActivities() {
        return activityService.getAllActivities();
    }

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('USER') or hasRole('OPERATOR')")
    public List<Activity> getUserActivities(@PathVariable Long userId) {
        return activityService.getActivitiesByUserId(userId);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('OPERATOR')")
    public Activity createActivity(@RequestBody Activity activity) {
        return activityService.saveActivity(activity);
    }
}
