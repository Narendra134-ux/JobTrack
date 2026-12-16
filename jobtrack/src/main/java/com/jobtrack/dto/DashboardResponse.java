package com.jobtrack.dto;

public class DashboardResponse {

    private long totalApplications;
    private long applied;
    private long interviews;
    private long offered;
    private long selected;
    private long rejected;

    public DashboardResponse(
            long totalApplications,
            long applied,
            long interviews,
            long offered,
            long selected,
            long rejected) {

        this.totalApplications = totalApplications;
        this.applied = applied;
        this.interviews = interviews;
        this.offered = offered;
        this.selected = selected;
        this.rejected = rejected;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public long getApplied() {
        return applied;
    }

    public long getInterviews() {
        return interviews;
    }

    public long getOffered() {
        return offered;
    }

    public long getSelected() {
        return selected;
    }

    public long getRejected() {
        return rejected;
    }
}