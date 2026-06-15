package com.campusgpt.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "growth_profiles")
public class GrowthProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "career_goal", length = 150)
    private String careerGoal;

    @Column(name = "clarity_score")
    private Integer clarityScore = 0;

    @Column(name = "confidence_score")
    private Integer confidenceScore = 0;

    @Column(name = "skill_readiness_score")
    private Integer skillReadinessScore = 0;

    @Column(name = "growth_score")
    private Integer growthScore = 0;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    @PrePersist
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
        // Recalculate average growth score
        this.growthScore = (this.clarityScore + this.confidenceScore + this.skillReadinessScore) / 3;
    }

    public GrowthProfile() {}

    public GrowthProfile(User user, String careerGoal, Integer clarityScore, Integer confidenceScore, Integer skillReadinessScore) {
        this.user = user;
        this.careerGoal = careerGoal;
        this.clarityScore = clarityScore;
        this.confidenceScore = confidenceScore;
        this.skillReadinessScore = skillReadinessScore;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getCareerGoal() { return careerGoal; }
    public void setCareerGoal(String careerGoal) { this.careerGoal = careerGoal; }

    public Integer getClarityScore() { return clarityScore; }
    public void setClarityScore(Integer clarityScore) { this.clarityScore = clarityScore; }

    public Integer getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(Integer confidenceScore) { this.confidenceScore = confidenceScore; }

    public Integer getSkillReadinessScore() { return skillReadinessScore; }
    public void setSkillReadinessScore(Integer skillReadinessScore) { this.skillReadinessScore = skillReadinessScore; }

    public Integer getGrowthScore() { return growthScore; }
    public void setGrowthScore(Integer growthScore) { this.growthScore = growthScore; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
