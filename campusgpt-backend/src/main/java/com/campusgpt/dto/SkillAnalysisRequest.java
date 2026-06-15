package com.campusgpt.dto;

import jakarta.validation.constraints.NotBlank;

public class SkillAnalysisRequest {

    @NotBlank(message = "Career Goal is required")
    private String careerGoal;

    @NotBlank(message = "Current skills description is required")
    private String currentSkills;

    public SkillAnalysisRequest() {}

    public SkillAnalysisRequest(String careerGoal, String currentSkills) {
        this.careerGoal = careerGoal;
        this.currentSkills = currentSkills;
    }

    // Getters & Setters
    public String getCareerGoal() { return careerGoal; }
    public void setCareerGoal(String careerGoal) { this.careerGoal = careerGoal; }

    public String getCurrentSkills() { return currentSkills; }
    public void setCurrentSkills(String currentSkills) { this.currentSkills = currentSkills; }
}
