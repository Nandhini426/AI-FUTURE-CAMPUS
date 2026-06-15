package com.campusgpt.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(15))
            .build();

    public String generateCareerRecommendations(String whatYouLove, String whatYouAreGoodAt, String whatWorldNeeds, String careerGoals) {
        String prompt = "You are an expert IKIGAI career guidance counsellor. Given the following student's profile inputs:\n" +
                "- Things they love: " + whatYouLove + "\n" +
                "- Strengths and things they are good at: " + whatYouAreGoodAt + "\n" +
                "- What the world needs / industries of interest: " + whatWorldNeeds + "\n" +
                "- Income expectations & career goals: " + careerGoals + "\n\n" +
                "Evaluate the overlap between these four areas to calculate an overall 'ikigai_score' (an integer from 0 to 100) representing how aligned they are, and recommend the top 3 best-fit career matches.\n" +
                "You MUST return a JSON object with this exact structure:\n" +
                "{\n" +
                "  \"ikigai_score\": 85,\n" +
                "  \"recommendations\": [\n" +
                "    {\n" +
                "      \"career_name\": \"Full Stack Developer\",\n" +
                "      \"suitability_percentage\": 92,\n" +
                "      \"why_it_matches\": \"Detailed explanation of why it aligns with their interests, strengths, and financial goals.\",\n" +
                "      \"future_scope\": \"Brief outlook on employment rates and demand (e.g. cloud, AI, web SaaS).\",\n" +
                "      \"required_skills\": [\"React\", \"Spring Boot\", \"Java\", \"SQL\"],\n" +
                "      \"learning_roadmap\": [\n" +
                "        \"Phase 1: Master UI basics (HTML, CSS, basic React)\",\n" +
                "        \"Phase 2: Build REST APIs (Java 21, Spring Boot 3)\",\n" +
                "        \"Phase 3: Database design & SQL integration\",\n" +
                "        \"Phase 4: Build full stack portfolio projects\"\n" +
                "      ]\n" +
                "    }\n" +
                "  ]\n" +
                "}";

        if (isKeyMock()) {
            return getMockRecommendations(whatYouLove, whatYouAreGoodAt);
        }

        try {
            return callGeminiApi(prompt, true);
        } catch (Exception e) {
            e.printStackTrace();
            return getMockRecommendations(whatYouLove, whatYouAreGoodAt);
        }
    }

    public String generateChatResponse(String studentProfile, String ikigaiResults, String growthProfile, String chatHistory, String message) {
        // Detect stress or fear
        boolean isStressed = detectStress(message);

        String prompt = "You are CampusGPT, an empathetic and supportive AI Career Coach helping high school graduates and early career students discover their path, overcome confusion, and build confidence.\n\n" +
                "Student Context:\n" +
                "- Profile: " + studentProfile + "\n" +
                "- IKIGAI Matches: " + ikigaiResults + "\n" +
                "- Growth Metrics: " + growthProfile + "\n" +
                "- Chat History: " + chatHistory + "\n\n" +
                "Student Message: \"" + message + "\"\n\n";

        if (isStressed) {
            prompt += "IMPORTANT: The student is expressing stress, anxiety, fear, or confusion (e.g., 'I am scared', 'stressed', 'lost').\n" +
                    "Follow these special coaching instructions:\n" +
                    "1. Validate their feelings with deep empathy and warmth (do not dismiss their fears).\n" +
                    "2. Gently break down their overwhelming goals into small, bite-sized, non-scary steps.\n" +
                    "3. Suggest 2 immediate micro-actions they can complete today to feel more in control.\n" +
                    "4. Recommend 1 key skill to focus on next to boost their confidence.\n" +
                    "5. Conclude with an encouraging, confidence-boosting statement.\n" +
                    "NOTE: Never diagnose mental illness or provide medical/clinical advice. Focus strictly on career coaching, emotional support, and reassurance.";
        } else {
            prompt += "Provide career guidance, motivation, skill recommendations, and practical next steps. Be structured (use markdown and bullet points), encouraging, and professional.";
        }

        if (isKeyMock()) {
            return getMockChatResponse(message, isStressed);
        }

        try {
            return callGeminiApi(prompt, false);
        } catch (Exception e) {
            e.printStackTrace();
            return getMockChatResponse(message, isStressed);
        }
    }

    public String generateSkillAnalysis(String careerGoal, String currentSkills, String requiredSkillsFromDb) {
        String prompt = "Compare the student's current skills against the requirements for their target career.\n" +
                "- Target Career Goal: " + careerGoal + "\n" +
                "- Student's Current Skills: " + currentSkills + "\n" +
                "- Required Reference Skills: " + requiredSkillsFromDb + "\n\n" +
                "Analyze the gap and return a JSON object with this exact structure:\n" +
                "{\n" +
                "  \"currentSkills\": [\"React\", \"HTML\"],\n" +
                "  \"missingSkills\": [\"Spring Boot\", \"MySQL\", \"Docker\"],\n" +
                "  \"prioritySkills\": [\"Spring Boot (High Priority)\", \"MySQL (Medium Priority)\"],\n" +
                "  \"skillReadinessScore\": 45,\n" +
                "  \"recommendations\": [\n" +
                "     \"Enroll in a Spring Boot starter course\",\n" +
                "     \"Build a basic MySQL database CRUD project\"\n" +
                "  ],\n" +
                "  \"roadmap\": [\n" +
                "     \"Week 1-2: Core Spring framework basics\",\n" +
                "     \"Week 3-4: Hibernate & database mappings\",\n" +
                "     \"Week 5-6: Connecting React frontend to Spring Boot\"\n" +
                "  ]\n" +
                "}";

        if (isKeyMock()) {
            return getMockSkillAnalysis(careerGoal, currentSkills);
        }

        try {
            return callGeminiApi(prompt, true);
        } catch (Exception e) {
            e.printStackTrace();
            return getMockSkillAnalysis(careerGoal, currentSkills);
        }
    }

    private boolean isKeyMock() {
        return apiKey == null || apiKey.trim().isEmpty() || apiKey.equals("YOUR_GEMINI_API_KEY");
    }

    private boolean detectStress(String message) {
        String msg = message.toLowerCase();
        return msg.contains("scared") || msg.contains("stress") || msg.contains("confused") ||
                msg.contains("lost") || msg.contains("afraid") || msg.contains("anxious") ||
                msg.contains("worry") || msg.contains("depressed") || msg.contains("don't know what to do");
    }

    private String callGeminiApi(String prompt, boolean forceJson) throws Exception {
        Map<String, Object> textPart = new HashMap<>();
        textPart.put("text", prompt);

        Map<String, Object> parts = new HashMap<>();
        parts.put("parts", new Object[]{textPart});

        Map<String, Object> contentNode = new HashMap<>();
        contentNode.put("contents", new Object[]{parts});

        if (forceJson) {
            Map<String, Object> generationConfig = new HashMap<>();
            generationConfig.put("responseMimeType", "application/json");
            contentNode.put("generationConfig", generationConfig);
        }

        String requestBody = objectMapper.writeValueAsString(contentNode);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(apiUrl + "?key=" + apiKey))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

        if (response.statusCode() != 200) {
            throw new RuntimeException("Gemini API call failed with status: " + response.statusCode() + " response: " + response.body());
        }

        JsonNode rootNode = objectMapper.readTree(response.body());
        JsonNode candidatesNode = rootNode.path("candidates");
        if (candidatesNode.isArray() && candidatesNode.size() > 0) {
            JsonNode textNode = candidatesNode.get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text");
            return textNode.asText();
        }

        throw new RuntimeException("Unexpected response structure from Gemini API");
    }

    // --- MOCK FALLBACK PROVIDERS ---

    private String getMockRecommendations(String whatYouLove, String whatYouAreGoodAt) {
        return "{\n" +
                "  \"ikigai_score\": 78,\n" +
                "  \"recommendations\": [\n" +
                "    {\n" +
                "      \"career_name\": \"Full Stack Developer\",\n" +
                "      \"suitability_percentage\": 88,\n" +
                "      \"why_it_matches\": \"Matches your curiosity for building things and coding projects. It aligns with your interest in " + whatYouLove + " and strengths like " + whatYouAreGoodAt + ".\",\n" +
                "      \"future_scope\": \"High. Every software firm, startup, and traditional enterprise is hiring full stack capabilities for web products.\",\n" +
                "      \"required_skills\": [\"React\", \"TypeScript\", \"Java\", \"Spring Boot\", \"MySQL\"],\n" +
                "      \"learning_roadmap\": [\n" +
                "        \"Phase 1: Web Fundamentals (HTML, CSS, JavaScript)\",\n" +
                "        \"Phase 2: Modern Frontend libraries (React, Vite, Tailwind)\",\n" +
                "        \"Phase 3: Server Side engineering (Spring Boot, REST Controllers)\",\n" +
                "        \"Phase 4: Datastores (MySQL, Hibernate) and cloud deployment\"\n" +
                "      ]\n" +
                "    },\n" +
                "    {\n" +
                "      \"career_name\": \"UI/UX Designer\",\n" +
                "      \"suitability_percentage\": 82,\n" +
                "      \"why_it_matches\": \"Blends your creative spark with technical prototyping. Aligns nicely with passions like design and creation.\",\n" +
                "      \"future_scope\": \"High. Exceptional, clean styling is the number one metric that sets modern SaaS and consumer platforms apart.\",\n" +
                "      \"required_skills\": [\"Figma\", \"Typography\", \"Wireframing\", \"Tailwind CSS\", \"Responsive Design\"],\n" +
                "      \"learning_roadmap\": [\n" +
                "        \"Phase 1: Basic design theory (layouts, grid spacing, visual hierarchy)\",\n" +
                "        \"Phase 2: Figma tool mastery (components, auto-layout, interactive prototypes)\",\n" +
                "        \"Phase 3: User research methodologies and user persona drafting\",\n" +
                "        \"Phase 4: UI development styling handoffs (HTML/CSS conversion)\"\n" +
                "      ]\n" +
                "    }\n" +
                "  ]\n" +
                "}";
    }

    private String getMockChatResponse(String message, boolean isStressed) {
        if (isStressed) {
            return "### I Hear You and Your Feelings Are Completely Valid 💙\n\n" +
                    "Feeling confused, lost, or scared about your career path is **100% normal** at this stage. You don't have to figure out the next 40 years of your life today. Let's take a deep breath and break this down together.\n\n" +
                    "Here is a small, manageable plan to help you feel more in control:\n\n" +
                    "#### 1. Validate the Cause\n" +
                    "It sounds like you are experiencing **analysis paralysis**—trying to look at too many options at once can freeze anyone. This is a common hurdle when selecting a career path.\n\n" +
                    "#### 2. Two Immediate Actions for Today:\n" +
                    "* **Action 1:** Pick just *one* small area that interests you (e.g., building a UI or writing a simple script) and spend only 20 minutes playing with it. No pressure, just exploring.\n" +
                    "* **Action 2:** Write down your biggest fear on a piece of paper. Seeing it written down often takes away some of its power.\n\n" +
                    "#### 3. Confidence Boosting Skill:\n" +
                    "Let's focus on **Basic Git / GitHub**. It takes less than 30 minutes to learn the core concepts (add, commit, push), but having your own repo setup gives you an immediate boost in tech confidence!\n\n" +
                    "**Remember:** You are taking active steps right now just by seeking guidance. Progress happens one small step at a time!";
        } else {
            return "### Hello! I'm CampusGPT, your Career Clarity Coach. 🚀\n\n" +
                    "It is great to connect with you. Based on your profile, here are some thoughts on how you can accelerate your journey:\n\n" +
                    "* **Explore Your Strengths:** Double down on practical projects where you can show visual progress. If you like design or backend APIs, build micro-products that combine both.\n" +
                    "* **Continuous Learning:** Start allocating 45 minutes a day to learning. Focus on concepts like building secure routes, REST architectures, or responsive layouts.\n" +
                    "* **Actionable Step:** Try integrating a simple API (like a weather service or a static database query) to see how data flows from the frontend to the backend.\n\n" +
                    "What specific technical stack or career pathway are you currently most curious about? Let me know, and we can map it out!";
        }
    }

    private String getMockSkillAnalysis(String careerGoal, String currentSkills) {
        return "{\n" +
                "  \"currentSkills\": [\"React\", \"HTML\", \"CSS\"],\n" +
                "  \"missingSkills\": [\"Spring Boot\", \"MySQL\", \"Spring Security\", \"JWT\", \"Git\"],\n" +
                "  \"prioritySkills\": [\"Spring Boot (High Priority)\", \"MySQL (High Priority)\", \"JWT Security (Medium Priority)\"],\n" +
                "  \"skillReadinessScore\": 40,\n" +
                "  \"recommendations\": [\n" +
                "     \"Complete a foundational Spring Boot crash course\",\n" +
                "     \"Practice writing standard SQL schemas and foreign keys\",\n" +
                "     \"Set up basic CORS and JWT filters in a local Spring environment\"\n" +
                "  ],\n" +
                "  \"roadmap\": [\n" +
                "     \"Phase 1: Learn Java 21 core fundamentals (3-5 days)\",\n" +
                "     \"Phase 2: Map JPA Entities and setup MySQL database (5 days)\",\n" +
                "     \"Phase 3: Implement Authentication APIs and security filters (5 days)\",\n" +
                "     \"Phase 4: Integrate Axios endpoints with the React client (3 days)\"\n" +
                "  ]\n" +
                "}";
    }
}
