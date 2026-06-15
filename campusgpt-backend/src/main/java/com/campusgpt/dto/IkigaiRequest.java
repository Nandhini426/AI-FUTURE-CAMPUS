package com.campusgpt.dto;

import jakarta.validation.constraints.NotBlank;

public class IkigaiRequest {

    @NotBlank(message = "Please describe what you love")
    private String whatYouLove;

    @NotBlank(message = "Please describe what you are good at")
    private String whatYouAreGoodAt;

    @NotBlank(message = "Please describe what the world needs")
    private String whatWorldNeeds;

    @NotBlank(message = "Please describe your career/financial goals")
    private String careerGoals;

    public IkigaiRequest() {}

    public IkigaiRequest(String whatYouLove, String whatYouAreGoodAt, String whatWorldNeeds, String careerGoals) {
        this.whatYouLove = whatYouLove;
        this.whatYouAreGoodAt = whatYouAreGoodAt;
        this.whatWorldNeeds = whatWorldNeeds;
        this.careerGoals = careerGoals;
    }

    // Getters & Setters
    public String getWhatYouLove() { return whatYouLove; }
    public void setWhatYouLove(String whatYouLove) { this.whatYouLove = whatYouLove; }

    public String getWhatYouAreGoodAt() { return whatYouAreGoodAt; }
    public void setWhatYouAreGoodAt(String whatYouAreGoodAt) { this.whatYouAreGoodAt = whatYouAreGoodAt; }

    public String getWhatWorldNeeds() { return whatWorldNeeds; }
    public void setWhatWorldNeeds(String whatWorldNeeds) { this.whatWorldNeeds = whatWorldNeeds; }

    public String getCareerGoals() { return careerGoals; }
    public void setCareerGoals(String careerGoals) { this.careerGoals = careerGoals; }
}
