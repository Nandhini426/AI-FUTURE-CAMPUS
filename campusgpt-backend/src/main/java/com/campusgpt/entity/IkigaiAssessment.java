package com.campusgpt.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ikigai_assessments")
public class IkigaiAssessment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "what_you_love", nullable = false, columnDefinition = "TEXT")
    private String whatYouLove;

    @Column(name = "what_you_are_good_at", nullable = false, columnDefinition = "TEXT")
    private String whatYouAreGoodAt;

    @Column(name = "what_world_needs", nullable = false, columnDefinition = "TEXT")
    private String whatWorldNeeds;

    @Column(name = "career_goals", nullable = false, columnDefinition = "TEXT")
    private String careerGoals;

    @Column(name = "ikigai_score")
    private Integer ikigaiScore = 0;

    @Column(name = "career_recommendations", columnDefinition = "LONGTEXT")
    private String careerRecommendations;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public IkigaiAssessment() {}

    public IkigaiAssessment(User user, String whatYouLove, String whatYouAreGoodAt, String whatWorldNeeds, String careerGoals, Integer ikigaiScore, String careerRecommendations) {
        this.user = user;
        this.whatYouLove = whatYouLove;
        this.whatYouAreGoodAt = whatYouAreGoodAt;
        this.whatWorldNeeds = whatWorldNeeds;
        this.careerGoals = careerGoals;
        this.ikigaiScore = ikigaiScore;
        this.careerRecommendations = careerRecommendations;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getWhatYouLove() { return whatYouLove; }
    public void setWhatYouLove(String whatYouLove) { this.whatYouLove = whatYouLove; }

    public String getWhatYouAreGoodAt() { return whatYouAreGoodAt; }
    public void setWhatYouAreGoodAt(String whatYouAreGoodAt) { this.whatYouAreGoodAt = whatYouAreGoodAt; }

    public String getWhatWorldNeeds() { return whatWorldNeeds; }
    public void setWhatWorldNeeds(String whatWorldNeeds) { this.whatWorldNeeds = whatWorldNeeds; }

    public String getCareerGoals() { return careerGoals; }
    public void setCareerGoals(String careerGoals) { this.careerGoals = careerGoals; }

    public Integer getIkigaiScore() { return ikigaiScore; }
    public void setIkigaiScore(Integer ikigaiScore) { this.ikigaiScore = ikigaiScore; }

    public String getCareerRecommendations() { return careerRecommendations; }
    public void setCareerRecommendations(String careerRecommendations) { this.careerRecommendations = careerRecommendations; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
