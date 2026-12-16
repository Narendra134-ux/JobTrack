package com.jobtrack.service;

import com.jobtrack.entity.JobApplication;
import java.time.LocalDate;
import java.util.List;
import com.jobtrack.dto.DashboardResponse;
import com.jobtrack.entity.User;
import com.jobtrack.repository.JobApplicationRepository;
import com.jobtrack.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class DashboardService {

    private final JobApplicationRepository repository;
    private final UserRepository userRepository;

    public DashboardService(
            JobApplicationRepository repository,
            UserRepository userRepository) {

        this.repository = repository;
        this.userRepository = userRepository;
    }

    public DashboardResponse getDashboard(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"));

        Long userId = user.getId();

        long totalApplications =
                repository.countByUser_Id(userId);

        long applied =
                repository.countByUser_IdAndStatusIgnoreCase(
                        userId, "APPLIED");

        long interviews =
                repository.countByUser_IdAndStatusIgnoreCase(
                        userId, "INTERVIEW");

        long offered =
                repository.countByUser_IdAndStatusIgnoreCase(
                        userId, "OFFERED");

        long selected =
                repository.countByUser_IdAndStatusIgnoreCase(
                        userId, "SELECTED");

        long rejected =
                repository.countByUser_IdAndStatusIgnoreCase(
                        userId, "REJECTED");

        return new DashboardResponse(
                totalApplications,
                applied,
                interviews,
                offered,
                selected,
                rejected
        );
    }
    public List<JobApplication> getUpcomingInterviews(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"));

        return repository
                .findByUser_IdAndStatusIgnoreCaseAndInterviewDateGreaterThanEqualOrderByInterviewDateAsc(
                        user.getId(),
                        "INTERVIEW",
                        LocalDate.now());
    }
}