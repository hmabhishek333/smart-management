package com.smartmanagement.service;

import com.smartmanagement.entity.Activity;
import com.smartmanagement.repository.ActivityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ActivityService {
    @Autowired
    private ActivityRepository activityRepository;

    public List<Activity> getAllActivities() { return activityRepository.findAll(); }
    public List<Activity> getActivitiesByUserId(Long userId) { return activityRepository.findByUserId(userId); }
    public Activity saveActivity(Activity activity) { return activityRepository.save(activity); }
}
