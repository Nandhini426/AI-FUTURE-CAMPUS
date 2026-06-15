package com.campusgpt.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class GrowthUpdateRequest {

    @NotNull(message = "Clarity score is required")
    @Min(0) @Max(100)
    private Integer clarityScore;

    @NotNull(message = "Confidence score is required")
    @Min(0) @Max(100)
    private Integer confidenceScore;

    @NotNull(message = "Skill readiness score is required")
    @Min(0) @Max(100)
    private Integer skillReadinessScore;

    private String careerGoal;

    public GrowthUpdateRequest() {}

    public GrowthUpdateRequest(Integer clarityScore, Integer confidenceScore, Integer skillReadinessScore, String careerGoal) {
        this.clarityScore = clarityScore;
        this.confidenceScore = confidenceScore;
        this.skillReadinessScore = skillReadinessScore;
        this.careerGoal = careerGoal;
    }

    // Getters & Setters
    public Integer getClarityScore() { return clarityScore; }
    public void setClarityScore(Integer clarityScore) { this.clarityScore = clarityScore; }

    public Integer getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(Integer confidenceScore) { this.confidenceScore = confidenceScore; }

    public Integer getSkillReadinessScore() { return skillReadinessScore; }
    public void setSkillReadinessScore(Integer skillReadinessScore) { this.skillReadinessScore = skillReadinessScore; }

    public String getCareerGoal() { return careerGoal; }
    public void setCareerGoal(String careerGoal) { this.careerGoal = careerGoal; }
}
