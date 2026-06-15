package com.campusgpt.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "career_skills")
public class CareerSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "career_name", nullable = false, unique = true, length = 150)
    private String careerName;

    @Column(name = "required_skills", nullable = false, columnDefinition = "TEXT")
    private String requiredSkills;

    @Column(name = "career_description", columnDefinition = "TEXT")
    private String careerDescription;

    @Column(name = "future_scope", columnDefinition = "TEXT")
    private String futureScope;

    public CareerSkill() {}

    public CareerSkill(String careerName, String requiredSkills, String careerDescription, String futureScope) {
        this.careerName = careerName;
        this.requiredSkills = requiredSkills;
        this.careerDescription = careerDescription;
        this.futureScope = futureScope;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCareerName() { return careerName; }
    public void setCareerName(String careerName) { this.careerName = careerName; }

    public String getRequiredSkills() { return requiredSkills; }
    public void setRequiredSkills(String requiredSkills) { this.requiredSkills = requiredSkills; }

    public String getCareerDescription() { return careerDescription; }
    public void setCareerDescription(String careerDescription) { this.careerDescription = careerDescription; }

    public String getFutureScope() { return futureScope; }
    public void setFutureScope(String futureScope) { this.futureScope = futureScope; }
}
