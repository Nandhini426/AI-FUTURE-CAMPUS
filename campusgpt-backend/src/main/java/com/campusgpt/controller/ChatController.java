package com.campusgpt.controller;

import com.campusgpt.dto.ApiResponse;
import com.campusgpt.dto.ChatRequest;
import com.campusgpt.dto.ChatResponse;
import com.campusgpt.entity.ChatHistory;
import com.campusgpt.entity.GrowthProfile;
import com.campusgpt.entity.IkigaiAssessment;
import com.campusgpt.entity.User;
import com.campusgpt.repository.ChatHistoryRepository;
import com.campusgpt.repository.GrowthProfileRepository;
import com.campusgpt.repository.IkigaiAssessmentRepository;
import com.campusgpt.repository.UserRepository;
import com.campusgpt.service.GeminiService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin
public class ChatController {

    private final UserRepository userRepository;
    private final ChatHistoryRepository chatHistoryRepository;
    private final IkigaiAssessmentRepository assessmentRepository;
    private final GrowthProfileRepository growthProfileRepository;
    private final GeminiService geminiService;

    public ChatController(UserRepository userRepository, 
                          ChatHistoryRepository chatHistoryRepository,
                          IkigaiAssessmentRepository assessmentRepository,
                          GrowthProfileRepository growthProfileRepository,
                          GeminiService geminiService) {
        this.userRepository = userRepository;
        this.chatHistoryRepository = chatHistoryRepository;
        this.assessmentRepository = assessmentRepository;
        this.growthProfileRepository = growthProfileRepository;
        this.geminiService = geminiService;
    }

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }

    @PostMapping("/message")
    public ResponseEntity<ApiResponse<ChatResponse>> sendMessage(@Valid @RequestBody ChatRequest request) {
        User user = getAuthenticatedUser();
        String studentMessage = request.getMessage();

        // 1. Load User Profile Details
        String studentProfile = String.format("Name: %s, Email: %s, Registration Date: %s",
                user.getName(), user.getEmail(), user.getCreatedAt().toString());

        // 2. Load latest IKIGAI assessment
        List<IkigaiAssessment> assessments = assessmentRepository.findByUserOrderByCreatedAtDesc(user);
        String ikigaiContext = "No assessment completed yet.";
        if (!assessments.isEmpty()) {
            IkigaiAssessment latest = assessments.get(0);
            ikigaiContext = String.format("Love: %s, Good At: %s, Needs: %s, Goals: %s, Score: %d, Recommendations: %s",
                    latest.getWhatYouLove(), latest.getWhatYouAreGoodAt(), latest.getWhatWorldNeeds(),
                    latest.getCareerGoals(), latest.getIkigaiScore(), latest.getCareerRecommendations());
        }

        // 3. Load Growth Profile
        GrowthProfile growthProfile = growthProfileRepository.findByUser(user)
                .orElse(new GrowthProfile(user, "Not Set", 0, 0, 0));
        String growthContext = String.format("Career Goal: %s, Clarity Score: %d, Confidence Score: %d, Skill Readiness: %d, Growth Score: %d",
                growthProfile.getCareerGoal(), growthProfile.getClarityScore(), growthProfile.getConfidenceScore(),
                growthProfile.getSkillReadinessScore(), growthProfile.getGrowthScore());

        // 4. Load past messages (limit context length to last 10 messages to optimize tokens)
        List<ChatHistory> historyList = chatHistoryRepository.findByUserOrderByCreatedAtAsc(user);
        if (historyList.size() > 10) {
            historyList = historyList.subList(historyList.size() - 10, historyList.size());
        }
        String historyContext = historyList.stream()
                .map(h -> String.format("User: %s\nAI: %s", h.getUserMessage(), h.getAiResponse()))
                .collect(Collectors.joining("\n---\n"));

        // 5. Detect if message relates to fear/stress and slightly impact scores
        boolean isStressed = studentMessage.toLowerCase().matches(".*(scared|stress|confused|lost|afraid|anxious|worry|sad|depressed|don't know).*");
        if (isStressed && growthProfile.getConfidenceScore() > 40) {
            // Temporarily lower confidence, showing real-time feedback on dashboard
            growthProfile.setConfidenceScore(Math.max(30, growthProfile.getConfidenceScore() - 10));
            growthProfileRepository.save(growthProfile);
        } else if (!isStressed && growthProfile.getConfidenceScore() < 95) {
            // Conversing positively boosts confidence slowly
            growthProfile.setConfidenceScore(Math.min(98, growthProfile.getConfidenceScore() + 3));
            growthProfileRepository.save(growthProfile);
        }

        // 6. Generate response from Gemini
        String aiResponse = geminiService.generateChatResponse(
                studentProfile,
                ikigaiContext,
                growthContext,
                historyContext,
                studentMessage
        );

        // 7. Save to Chat History
        ChatHistory chatHistory = new ChatHistory(user, studentMessage, aiResponse);
        chatHistoryRepository.save(chatHistory);

        return ResponseEntity.ok(ApiResponse.success("Message processed successfully", new ChatResponse(aiResponse)));
    }

    @GetMapping("/history")
    public ResponseEntity<ApiResponse<List<ChatHistory>>> getHistory() {
        User user = getAuthenticatedUser();
        List<ChatHistory> history = chatHistoryRepository.findByUserOrderByCreatedAtAsc(user);
        return ResponseEntity.ok(ApiResponse.success("Chat history retrieved successfully", history));
    }
}
