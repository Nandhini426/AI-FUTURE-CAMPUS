package com.campusgpt.dto;

import java.util.List;

public class SkillAnalysisResponse {
    private List<String> currentSkills;
    private List<String> missingSkills;
    private List<String> prioritySkills;
    private Integer skillReadinessScore;
    private List<String> recommendations;
    private List<String> roadmap;

    public SkillAnalysisResponse() {}

    public SkillAnalysisResponse(List<String> currentSkills, List<String> missingSkills, List<String> prioritySkills, Integer skillReadinessScore, List<String> recommendations, List<String> roadmap) {
        this.currentSkills = currentSkills;
        this.missingSkills = missingSkills;
        this.prioritySkills = prioritySkills;
        this.skillReadinessScore = skillReadinessScore;
        this.recommendations = recommendations;
        this.roadmap = roadmap;
    }

    // Getters & Setters
    public List<String> getCurrentSkills() { return currentSkills; }
    public void setCurrentSkills(List<String> currentSkills) { this.currentSkills = currentSkills; }

    public List<String> getMissingSkills() { return missingSkills; }
    public void setMissingSkills(List<String> missingSkills) { this.missingSkills = missingSkills; }

    public List<String> getPrioritySkills() { return prioritySkills; }
    public void setPrioritySkills(List<String> prioritySkills) { this.prioritySkills = prioritySkills; }

    public Integer getSkillReadinessScore() { return skillReadinessScore; }
    public void setSkillReadinessScore(Integer skillReadinessScore) { this.skillReadinessScore = skillReadinessScore; }

    public List<String> getRecommendations() { return recommendations; }
    public void setRecommendations(List<String> recommendations) { this.recommendations = recommendations; }

    public List<String> getRoadmap() { return roadmap; }
    public void setRoadmap(List<String> roadmap) { this.roadmap = roadmap; }
}
