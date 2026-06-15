package com.campusgpt.controller;

import com.campusgpt.dto.ApiResponse;
import com.campusgpt.dto.SkillAnalysisRequest;
import com.campusgpt.dto.SkillAnalysisResponse;
import com.campusgpt.entity.CareerSkill;
import com.campusgpt.entity.GrowthProfile;
import com.campusgpt.entity.User;
import com.campusgpt.repository.CareerSkillRepository;
import com.campusgpt.repository.GrowthProfileRepository;
import com.campusgpt.repository.UserRepository;
import com.campusgpt.service.GeminiService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/skills")
@CrossOrigin
public class SkillController {

    private final UserRepository userRepository;
    private final CareerSkillRepository careerSkillRepository;
    private final GrowthProfileRepository growthProfileRepository;
    private final GeminiService geminiService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public SkillController(UserRepository userRepository, 
                           CareerSkillRepository careerSkillRepository,
                           GrowthProfileRepository growthProfileRepository,
                           GeminiService geminiService) {
        this.userRepository = userRepository;
        this.careerSkillRepository = careerSkillRepository;
        this.growthProfileRepository = growthProfileRepository;
        this.geminiService = geminiService;
    }

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }

    @PostMapping("/analyze")
    public ResponseEntity<ApiResponse<SkillAnalysisResponse>> analyze(@Valid @RequestBody SkillAnalysisRequest request) {
        User user = getAuthenticatedUser();

        // 1. Fetch requirements from reference database (if exists)
        Optional<CareerSkill> dbSkillOpt = careerSkillRepository.findByCareerNameIgnoreCase(request.getCareerGoal());
        String requiredSkillsFromDb = "None found in database reference templates.";
        if (dbSkillOpt.isPresent()) {
            requiredSkillsFromDb = dbSkillOpt.get().getRequiredSkills();
        }

        // 2. Query Gemini to analyze gap
        String rawJsonAnalysis = geminiService.generateSkillAnalysis(
                request.getCareerGoal(),
                request.getCurrentSkills(),
                requiredSkillsFromDb
        );

        // 3. Parse and convert response to DTO
        SkillAnalysisResponse analysisResponse;
        try {
            analysisResponse = objectMapper.readValue(rawJsonAnalysis, SkillAnalysisResponse.class);
        } catch (Exception e) {
            e.printStackTrace();
            // Fallback object construction in case model JSON formatting is slightly off
            analysisResponse = new SkillAnalysisResponse();
            analysisResponse.setSkillReadinessScore(50);
        }

        // 4. Update the student's Growth Profile with careerGoal and skillReadinessScore
        GrowthProfile growthProfile = growthProfileRepository.findByUser(user)
                .orElse(new GrowthProfile(user, request.getCareerGoal(), 0, 0, 0));

        growthProfile.setCareerGoal(request.getCareerGoal());
        if (analysisResponse.getSkillReadinessScore() != null) {
            growthProfile.setSkillReadinessScore(analysisResponse.getSkillReadinessScore());
        }
        growthProfileRepository.save(growthProfile);

        return ResponseEntity.ok(ApiResponse.success("Skill analysis completed successfully", analysisResponse));
    }
}
