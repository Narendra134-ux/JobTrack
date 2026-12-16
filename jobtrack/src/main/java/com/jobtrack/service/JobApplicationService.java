package com.jobtrack.service;

import com.jobtrack.entity.JobApplication;
import com.jobtrack.entity.User;
import com.jobtrack.repository.JobApplicationRepository;
import com.jobtrack.repository.UserRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Set;

@Service
public class JobApplicationService {

    private final JobApplicationRepository repository;
    private final UserRepository userRepository;

    public JobApplicationService(
            JobApplicationRepository repository,
            UserRepository userRepository) {

        this.repository = repository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "User not found"));
    }

    // Create application
    public JobApplication addApplication(
            JobApplication application, String email) {

        User user = getCurrentUser(email);

        application.setId(null);
        application.setUser(user);

        return repository.save(application);
    }

    // Get all applications
    public List<JobApplication> getAllApplications(String email) {

        User user = getCurrentUser(email);

        return repository.findAllByUser_Id(user.getId());
    }

    // Get application by ID
    public JobApplication getApplicationById(Long id, String email) {

        User user = getCurrentUser(email);

        return repository.findByIdAndUser_Id(id, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Application not found"));
    }

    // Update application
    public JobApplication updateApplication(
            Long id, JobApplication application, String email) {

        JobApplication existing = getApplicationById(id, email);

        existing.setCompanyName(application.getCompanyName());
        existing.setJobRole(application.getJobRole());
        existing.setLocation(application.getLocation());
        existing.setAppliedDate(application.getAppliedDate());
        existing.setStatus(application.getStatus());
        existing.setInterviewDate(application.getInterviewDate());
        existing.setNotes(application.getNotes());

        return repository.save(existing);
    }

    // Delete application
    public void deleteApplication(Long id, String email) {

        JobApplication application = getApplicationById(id, email);

        repository.delete(application);
    }

    // Existing search functionality
    public List<JobApplication> searchApplications(
            String company, String status,
            String jobRole, String email) {

        User user = getCurrentUser(email);

        return repository.searchWithPagination(
                user.getId(),
                normalize(company),
                normalize(status),
                normalize(jobRole),
                Pageable.unpaged()
        ).getContent();
    }

    // Search, filtering, pagination and sorting
    public Page<JobApplication> getPaginatedApplications(
            String company,
            String status,
            String jobRole,
            int page,
            int size,
            String sortBy,
            String direction,
            String email) {

        User user = getCurrentUser(email);

        if (page < 0 || size < 1 || size > 100) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid page number or page size");
        }

        Set<String> allowedSortFields = Set.of(
                "id",
                "companyName",
                "jobRole",
                "location",
                "appliedDate",
                "status",
                "interviewDate"
        );

        if (!allowedSortFields.contains(sortBy)) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid sorting field");
        }

        if (!"asc".equalsIgnoreCase(direction)
                && !"desc".equalsIgnoreCase(direction)) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid sorting direction");
        }

        Sort sort = Sort.by(
                Sort.Direction.fromString(direction), sortBy);

        if (!"id".equals(sortBy)) {
            sort = sort.and(Sort.by("id"));
        }

        Pageable pageable = PageRequest.of(page, size, sort);

        return repository.searchWithPagination(
                user.getId(),
                normalize(company),
                normalize(status),
                normalize(jobRole),
                pageable
        );
    }

    // Convert empty search parameters into null
    private String normalize(String value) {

        return value == null || value.isBlank()
                ? null
                : value.trim();
    }
}