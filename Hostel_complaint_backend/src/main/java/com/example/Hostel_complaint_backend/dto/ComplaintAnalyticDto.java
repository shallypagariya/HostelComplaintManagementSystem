package com.example.Hostel_complaint_backend.dto;

public class ComplaintAnalyticDto {

    private long total;
    private long pending;
    private long resolved;
    private String mostFrequentCategory;

    public ComplaintAnalyticDto(long total, long pending, long resolved, String mostFrequentCategory) {
        this.total = total;
        this.pending = pending;
        this.resolved = resolved;
        this.mostFrequentCategory = mostFrequentCategory;
    }

    public ComplaintAnalyticDto() {
    }

    public long getTotal() {
        return total;
    }

    public void setTotal(long total) {
        this.total = total;
    }

    public long getPending() {
        return pending;
    }

    public void setPending(long pending) {
        this.pending = pending;
    }

    public long getResolved() {
        return resolved;
    }

    public void setResolved(long resolved) {
        this.resolved = resolved;
    }

    public String getMostFrequentCategory() {
        return mostFrequentCategory;
    }

    public void setMostFrequentCategory(String mostFrequentCategory) {
        this.mostFrequentCategory = mostFrequentCategory;
    }
}



