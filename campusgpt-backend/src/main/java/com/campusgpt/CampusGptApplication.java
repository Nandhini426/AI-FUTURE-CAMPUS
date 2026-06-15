package com.campusgpt;

import com.campusgpt.entity.CareerSkill;
import com.campusgpt.repository.CareerSkillRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.Arrays;
import java.util.List;

@SpringBootApplication
public class CampusGptApplication {

    public static void main(String[] args) {
        SpringApplication.run(CampusGptApplication.class, args);
    }

    @Bean
    public CommandLineRunner initDatabase(CareerSkillRepository careerSkillRepository) {
        return args -> {
            if (careerSkillRepository.count() == 0) {
                List<CareerSkill> skillsList = Arrays.asList(
                    new CareerSkill(
                        "Full Stack Developer",
                        "Java, Spring Boot, React, TypeScript, MySQL, REST APIs, Git, Docker",
                        "Responsible for building both the front-end user interface and the back-end application logic, databases, and APIs.",
                        "Very High. SaaS companies and enterprise businesses constantly require developers who can build end-to-end features."
                    ),
                    new CareerSkill(
                        "UI/UX Designer",
                        "Figma, Wireframing, Visual Design, User Research, Prototyping, CSS Grid, Typography",
                        "Focuses on designing intuitive, accessible, and delightful digital user interfaces and pathways for websites and apps.",
                        "High. The demand for visually stunning, customer-centric software continues to escalate with AI products."
                    ),
                    new CareerSkill(
                        "Data Scientist & AI Engineer",
                        "Python, Machine Learning, SQL, Statistics, PyTorch, Gemini API, Data Wrangling",
                        "Analyzes massive data volumes to construct predictive models, integrate Large Language Models (LLMs), and deploy smart algorithms.",
                        "Exponential. Generative AI and automation are transforming every sector globally, creating huge demand."
                    ),
                    new CareerSkill(
                        "Product Manager",
                        "Agile/Scrum, Product Strategy, Communication, Market Research, Analytics, Roadmap Design",
                        "Orchestrates the roadmap, requirements, and cross-functional execution from conception to release of software products.",
                        "High. Successful product management is essential to align development and UX with business objectives."
                    ),
                    new CareerSkill(
                        "Digital Marketer & Growth Hacker",
                        "SEO, SEM, Google Analytics, Copywriting, A/B Testing, Email Automation, Social Strategy",
                        "Leverages marketing tech, analytical funnels, and advertising tactics to acquire, convert, and retain clients for digital products.",
                        "High. Digital channels represent the primary growth driver for both traditional and digital-native businesses."
                    )
                );
                careerSkillRepository.saveAll(skillsList);
                System.out.println(">> Database preloaded with " + skillsList.size() + " career skill templates.");
            }
        };
    }
}
