package com.jobtrack.repository;

import java.time.LocalDate;
import com.jobtrack.entity.JobApplication;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {

    List<JobApplication> findAllByUser_Id(Long userId);

    Optional<JobApplication> findByIdAndUser_Id(
            Long id, Long userId);

    List<JobApplication> findByUser_IdAndCompanyNameContainingIgnoreCase(
            Long userId, String companyName);

    List<JobApplication> findByUser_IdAndStatusIgnoreCase(
            Long userId, String status);

    List<JobApplication> findByUser_IdAndJobRoleContainingIgnoreCase(
            Long userId, String jobRole);

    List<JobApplication> findByUser_IdAndCompanyNameContainingIgnoreCaseAndStatusIgnoreCase(
            Long userId, String companyName, String status);

    // Search, filtering and pagination
    @Query("""
            SELECT j FROM JobApplication j
            WHERE j.user.id = :userId
            AND (:company IS NULL OR LOWER(j.companyName)
                LIKE LOWER(CONCAT('%', :company, '%')))
            AND (:status IS NULL OR LOWER(j.status)
                = LOWER(:status))
            AND (:jobRole IS NULL OR LOWER(j.jobRole)
                LIKE LOWER(CONCAT('%', :jobRole, '%')))
            """)
    Page<JobApplication> searchWithPagination(
            @Param("userId") Long userId,
            @Param("company") String company,
            @Param("status") String status,
            @Param("jobRole") String jobRole,
            Pageable pageable);

    // Dashboard: total applications
    long countByUser_Id(Long userId);

    // Dashboard: count applications by status
    long countByUser_IdAndStatusIgnoreCase(
            Long userId, String status);

    List<JobApplication>
    findByUser_IdAndStatusIgnoreCaseAndInterviewDateGreaterThanEqualOrderByInterviewDateAsc(
            Long userId,
            String status,
            LocalDate interviewDate);
}