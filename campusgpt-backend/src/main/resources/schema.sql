-- CampusGPT Database Schema & Seed Data

CREATE DATABASE IF NOT EXISTS campusgpt;
USE campusgpt;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'STUDENT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Career Skills Table
CREATE TABLE IF NOT EXISTS career_skills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    career_name VARCHAR(150) NOT NULL UNIQUE,
    required_skills TEXT NOT NULL,
    career_description TEXT,
    future_scope TEXT
);

-- 3. IKIGAI Assessments Table
CREATE TABLE IF NOT EXISTS ikigai_assessments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    what_you_love TEXT NOT NULL,
    what_you_are_good_at TEXT NOT NULL,
    what_world_needs TEXT NOT NULL,
    career_goals TEXT NOT NULL,
    ikigai_score INT DEFAULT 0,
    career_recommendations LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. Growth Profiles Table
CREATE TABLE IF NOT EXISTS growth_profiles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    career_goal VARCHAR(150),
    clarity_score INT DEFAULT 0,
    confidence_score INT DEFAULT 0,
    skill_readiness_score INT DEFAULT 0,
    growth_score INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 5. Chat History Table
CREATE TABLE IF NOT EXISTS chat_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    user_message TEXT NOT NULL,
    ai_response TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed Initial Data for career_skills reference table
INSERT INTO career_skills (career_name, required_skills, career_description, future_scope)
VALUES
('Full Stack Developer', 'Java, Spring Boot, React, TypeScript, MySQL, REST APIs, Git, Docker', 'Responsible for building both the front-end user interface and the back-end application logic, databases, and APIs.', 'Very High. SaaS companies and enterprise businesses constantly require developers who can build end-to-end features.'),
('UI/UX Designer', 'Figma, Wireframing, Visual Design, User Research, Prototyping, CSS Grid, Typography', 'Focuses on designing intuitive, accessible, and delightful digital user interfaces and pathways for websites and apps.', 'High. The demand for visually stunning, customer-centric software continues to escalate with AI products.'),
('Data Scientist & AI Engineer', 'Python, Machine Learning, SQL, Statistics, PyTorch, Gemini API, Data Wrangling', 'Analyzes massive data volumes to construct predictive models, integrate Large Language Models (LLMs), and deploy smart algorithms.', 'Exponential. Generative AI and automation are transforming every sector globally, creating huge demand.'),
('Product Manager', 'Agile/Scrum, Product Strategy, Communication, Market Research, Analytics, Roadmap Design', 'Orchestrates the roadmap, requirements, and cross-functional execution from conception to release of software products.', 'High. Successful product management is essential to align development and UX with business objectives.'),
('Digital Marketer & Growth Hacker', 'SEO, SEM, Google Analytics, Copywriting, A/B Testing, Email Automation, Social Strategy', 'Leverages marketing tech, analytical funnels, and advertising tactics to acquire, convert, and retain clients for digital products.', 'High. Digital channels represent the primary growth driver for both traditional and digital-native businesses.');
