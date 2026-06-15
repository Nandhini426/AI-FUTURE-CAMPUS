package com.campusgpt.controller;

import com.campusgpt.dto.ApiResponse;
import com.campusgpt.dto.IkigaiRequest;
import com.campusgpt.entity.GrowthProfile;
import com.campusgpt.entity.IkigaiAssessment;
import com.campusgpt.entity.User;
import com.campusgpt.repository.GrowthProfileRepository;
import com.campusgpt.repository.IkigaiAssessmentRepository;
import com.campusgpt.repository.UserRepository;
import com.campusgpt.service.GeminiService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ikigai")
@CrossOrigin
public class IkigaiController {

    private final UserRepository userRepository;
    private final IkigaiAssessmentRepository assessmentRepository;
    private final GrowthProfileRepository growthProfileRepository;
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public IkigaiController(UserRepository userRepository, 
                            IkigaiAssessmentRepository assessmentRepository,
                            GrowthProfileRepository growthProfileRepository,
                            GeminiService geminiService) {
        this.userRepository = userRepository;
        this.assessmentRepository = assessmentRepository;
        this.growthProfileRepository = growthProfileRepository;
        this.geminiService = geminiService;
    }

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }

    @PostMapping("/assess")
    public ResponseEntity<ApiResponse<String>> assess(@Valid @RequestBody IkigaiRequest request) {
        User user = getAuthenticatedUser();

        // Call Gemini Service
        String rawJsonRecommendations = geminiService.generateCareerRecommendations(
                request.getWhatYouLove(),
                request.getWhatYouAreGoodAt(),
                request.getWhatWorldNeeds(),
                request.getCareerGoals()
        );

        // Parse score and first recommended career to update user's growth profile
        int parsedScore = 75;
        String careerGoal = "Software Developer";
        try {
            JsonNode root = objectMapper.readTree(rawJsonRecommendations);
            if (root.has("ikigai_score")) {
                parsedScore = root.get("ikigai_score").asInt();
            }
            if (root.has("recommendations") && root.get("recommendations").isArray() && root.get("recommendations").size() > 0) {
                careerGoal = root.get("recommendations").get(0).path("career_name").asText();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        // Save assessment record
        IkigaiAssessment assessment = new IkigaiAssessment(
                user,
                request.getWhatYouLove(),
                request.getWhatYouAreGoodAt(),
                request.getWhatWorldNeeds(),
                request.getCareerGoals(),
                parsedScore,
                rawJsonRecommendations
        );
        assessmentRepository.save(assessment);

        // Update student's Growth Profile
        GrowthProfile growthProfile = growthProfileRepository.findByUser(user)
                .orElse(new GrowthProfile(user, careerGoal, 0, 0, 0));

        growthProfile.setCareerGoal(careerGoal);
        growthProfile.setClarityScore(85); // Completing IKIGAI bumps Clarity score immediately
        growthProfile.setConfidenceScore(75); // Bumps baseline confidence
        growthProfileRepository.save(growthProfile);

        return ResponseEntity.ok(ApiResponse.success("IKIGAI Assessment completed successfully", rawJsonRecommendations));
    }

    @GetMapping("/history")
    public ResponseEntity<ApiResponse<List<IkigaiAssessment>>> getHistory() {
        User user = getAuthenticatedUser();
        List<IkigaiAssessment> history = assessmentRepository.findByUserOrderByCreatedAtDesc(user);
        return ResponseEntity.ok(ApiResponse.success("Assessment history retrieved successfully", history));
    }
}
