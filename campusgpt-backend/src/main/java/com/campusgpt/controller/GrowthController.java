package com.campusgpt.controller;

import com.campusgpt.dto.ApiResponse;
import com.campusgpt.dto.GrowthUpdateRequest;
import com.campusgpt.entity.GrowthProfile;
import com.campusgpt.entity.User;
import com.campusgpt.repository.GrowthProfileRepository;
import com.campusgpt.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/growth")
@CrossOrigin
public class GrowthController {

    private final UserRepository userRepository;
    private final GrowthProfileRepository growthProfileRepository;

    public GrowthController(UserRepository userRepository, GrowthProfileRepository growthProfileRepository) {
        this.userRepository = userRepository;
        this.growthProfileRepository = growthProfileRepository;
    }

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<GrowthProfile>> getProfile() {
        User user = getAuthenticatedUser();
        GrowthProfile profile = growthProfileRepository.findByUser(user)
                .orElseGet(() -> {
                    GrowthProfile newProfile = new GrowthProfile(user, "Not Set", 0, 0, 0);
                    return growthProfileRepository.save(newProfile);
                });
        return ResponseEntity.ok(ApiResponse.success("Growth profile loaded successfully", profile));
    }

    @PostMapping("/update-scores")
    public ResponseEntity<ApiResponse<GrowthProfile>> updateScores(@Valid @RequestBody GrowthUpdateRequest request) {
        User user = getAuthenticatedUser();
        GrowthProfile profile = growthProfileRepository.findByUser(user)
                .orElse(new GrowthProfile(user, request.getCareerGoal(), 0, 0, 0));

        profile.setClarityScore(request.getClarityScore());
        profile.setConfidenceScore(request.getConfidenceScore());
        profile.setSkillReadinessScore(request.getSkillReadinessScore());
        if (request.getCareerGoal() != null && !request.getCareerGoal().trim().isEmpty()) {
            profile.setCareerGoal(request.getCareerGoal());
        }

        growthProfileRepository.save(profile);
        return ResponseEntity.ok(ApiResponse.success("Growth metrics updated successfully", profile));
    }
}
