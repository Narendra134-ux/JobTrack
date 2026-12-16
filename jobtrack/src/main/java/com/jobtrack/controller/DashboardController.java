package com.jobtrack.controller;

import com.jobtrack.entity.JobApplication;
import java.util.List;
import com.jobtrack.dto.DashboardResponse;
import com.jobtrack.service.DashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService service;

    public DashboardController(DashboardService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboard(
            Authentication authentication) {

        return ResponseEntity.ok(
                service.getDashboard(authentication.getName()));
    }
    @GetMapping("/interviews")
    public ResponseEntity<List<JobApplication>> getUpcomingInterviews(
            Authentication authentication) {

        return ResponseEntity.ok(
                service.getUpcomingInterviews(
                        authentication.getName()));
    }
}