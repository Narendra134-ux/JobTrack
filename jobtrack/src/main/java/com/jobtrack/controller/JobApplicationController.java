package com.jobtrack.controller;

import com.jobtrack.entity.JobApplication;
import com.jobtrack.service.JobApplicationService;
import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService service;

    public JobApplicationController(JobApplicationService service) {
        this.service = service;
    }

    // Create application
    @PostMapping
    public ResponseEntity<JobApplication> addApplication(
            @Valid @RequestBody JobApplication application,
            Authentication authentication) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(service.addApplication(
                        application, authentication.getName()));
    }

    // Existing search and filtering
    @GetMapping
    public ResponseEntity<List<JobApplication>> getAllApplications(
            @RequestParam(required = false) String company,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String jobRole,
            Authentication authentication) {

        return ResponseEntity.ok(
                service.searchApplications(
                        company, status, jobRole,
                        authentication.getName()));
    }

    // Pagination, sorting and filtering
    @GetMapping("/paginated")
    public ResponseEntity<Page<JobApplication>> getPaginatedApplications(
            @RequestParam(required = false) String company,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String jobRole,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "appliedDate,desc") String sort,
            Authentication authentication) {

        String[] sortParams = sort.split(",", -1);

        if (sortParams.length != 2) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Sort format must be field,direction");
        }

        return ResponseEntity.ok(
                service.getPaginatedApplications(
                        company,
                        status,
                        jobRole,
                        page,
                        size,
                        sortParams[0].trim(),
                        sortParams[1].trim(),
                        authentication.getName()));
    }

    // Get application by ID
    @GetMapping("/{id}")
    public ResponseEntity<JobApplication> getApplicationById(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                service.getApplicationById(
                        id, authentication.getName()));
    }

    // Update application
    @PutMapping("/{id}")
    public ResponseEntity<JobApplication> updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody JobApplication application,
            Authentication authentication) {

        return ResponseEntity.ok(
                service.updateApplication(
                        id, application, authentication.getName()));
    }

    // Delete application
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(
            @PathVariable Long id,
            Authentication authentication) {

        service.deleteApplication(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}