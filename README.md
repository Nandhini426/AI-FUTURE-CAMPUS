# CampusGPT: From Confusion to Confidence

CampusGPT is an AI-powered Career Clarity and Growth Platform designed for students who have completed school (12th grade) or are beginning their career journey. It helps students discover suitable careers using the IKIGAI framework, identify skill gaps, construct learning roadmaps, manage stress or fear regarding their future, and track growth progress in real time.

---

## 📂 Complete Folder Structure

```
AI FUTURE CAMPUS 2030/
├── campusgpt-backend/                   # Spring Boot 3 + Java 21 Backend
│   ├── src/main/java/com/campusgpt/
│   │   ├── CampusGptApplication.java    # Main Entry & Seed Data Loader
│   │   ├── config/                      # Web Security, JWT Filter, CORS
│   │   ├── controller/                  # REST Controllers (Auth, IKIGAI, Chat, Growth, Skills)
│   │   ├── dto/                         # Request / Response DTO schemas
│   │   ├── entity/                      # JPA Entities (User, Assessment, Growth, Chat, Reference)
│   │   ├── exception/                   # Custom Exception and Global Exception Handler
│   │   ├── repository/                  # JPA Database Repositories
│   │   └── service/                     # Gemini AI integration and User Detail service
│   ├── src/main/resources/
│   │   ├── application.yml              # Server, Security, DB, and Gemini properties
│   │   └── schema.sql                   # MySQL DB Schema documentation
│   ├── pom.xml                          # Maven build specifications
│   └── .mvn/                            # Maven Wrapper files
└── campusgpt-frontend/                  # React 19 + TypeScript + Vite Frontend
    ├── src/
    │   ├── assets/                      # Media assets
    │   ├── components/                  # ProtectedRoute, Sidebar Layout wrapper
    │   ├── pages/                       # Pages (Landing, Auth, Quiz, Recommendations, Chat, Skills, Growth)
    │   ├── services/                    # Axios client instance with JWT refresh interceptors
    │   ├── App.tsx                      # App entry point, React Router, QueryClient
    │   ├── index.css                    # Tailwind CSS directives & glassmorphic presets
    │   └── main.tsx                     # React DOM mounter
    ├── index.html                       # HTML main document
    ├── tailwind.config.js               # Tailwind custom color palettes & neon shadows
    ├── vite.config.ts                   # Vite configuration (server port & backend proxy rules)
    └── package.json                     # NodeJS dependencies config
```

---

## 🛠️ Tech Stack & Prerequisites

### Backend
* Java 21 (LTS)
* Spring Boot 3.3.0
* Spring Security (JWT Stateless auth)
* Spring Data JPA (Hibernate ORM)
* MySQL database
* Google Gemini API (or Mock simulator fallback)

### Frontend
* React 19
* Vite + TypeScript
* Tailwind CSS (futuristic Glassmorphism)
* Recharts (Data visualization)
* Framer Motion (page animations)
* Axios (API connector)
* React Hook Form + Zod (Validation)

---

## ⚙️ Environment Configurations

The system is designed with sensible defaults, but can be overridden using environment variables.

### Backend Configurations (`campusgpt-backend/src/main/resources/application.yml`)
* **`DB_URL`**: JDBC connection URL for MySQL (Default: `jdbc:mysql://localhost:3306/campusgpt?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`)
* **`DB_USERNAME`**: MySQL username (Default: `root`)
* **`DB_PASSWORD`**: MySQL password (Default: `""`)
* **`JWT_SECRET`**: Base64 encoded signing secret (Default: `dGhpcy1pcy1hLXNlY3VyZS1hbmQtc3VmaWNpZW50bHktbG9uZy1zZWNyZXQta2V5LWZvci1jYW1wdXNncHQtbXZw`)
* **`GEMINI_API_KEY`**: Google Gemini API developer key (Default: `YOUR_GEMINI_API_KEY`). *If left empty or as default, the backend automatically generates high-quality mock data for testing.*

### Frontend Configurations (`campusgpt-frontend/vite.config.ts`)
* Configured to run on local port `5173` and automatically proxies requests starting with `/api` to the Spring Boot backend on port `8080`.

---

## 📑 REST API Documentation

All secure endpoints require the header: `Authorization: Bearer <jwt_access_token>`.

### Authentication Endpoints
| HTTP Method | Endpoint | Description | Payload Format | Access |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Registers a student user & pre-creates growth profile. | `{ "name", "email", "password" }` | Public |
| **POST** | `/api/auth/login` | Authenticates user & issues access/refresh tokens. | `{ "email", "password" }` | Public |
| **POST** | `/api/auth/refresh` | Generates a new access token using a refresh token. | `{ "refreshToken" }` | Public |

### Core Ecosystem Endpoints
| HTTP Method | Endpoint | Description | Payload Format | Access |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/ikigai/assess` | Submit interests. Triggers Gemini recommendation engine. | `{ "whatYouLove", "whatYouAreGoodAt", "whatWorldNeeds", "careerGoals" }` | Student |
| **GET** | `/api/ikigai/history` | Retrieves lists of completed assessments. | None | Student |
| **POST** | `/api/chat/message` | Sends user message to AI coach. Evaluates stress/fear. | `{ "message" }` | Student |
| **GET** | `/api/chat/history` | Retrieves user's chat log history. | None | Student |
| **POST** | `/api/skills/analyze` | Generates gap reports & roadmap steps against DB reference. | `{ "careerGoal", "currentSkills" }` | Student |
| **GET** | `/api/growth/profile` | Loads clarity, confidence, readiness, and growth index. | None | Student |
| **POST** | `/api/growth/update-scores` | Updates scores manually or programmatically. | `{ "clarityScore", "confidenceScore", "skillReadinessScore", "careerGoal" }` | Student |

---

## 🚀 Step-by-Step Run Instructions

### 1. Database Setup
1. Open your MySQL client (e.g. MySQL Workbench, phpMyAdmin, or terminal).
2. Execute the database creation command:
   ```sql
   CREATE DATABASE IF NOT EXISTS campusgpt;
   ```

### 2. Launch Backend
1. Open a terminal in `/campusgpt-backend`.
2. Clean and compile the Spring Boot application using Maven:
   ```bash
   mvn clean package -DskipTests
   ```
   *(Or open the folder in an IDE like IntelliJ IDEA or Eclipse STS and run `CampusGptApplication` as a Spring Boot App).*
3. Run the compiled jar file:
   ```bash
   java -jar target/campusgpt-backend-0.0.1-SNAPSHOT.jar
   ```
4. The server will start on port `8080`.

### 3. Launch Frontend
1. Open another terminal in `/campusgpt-frontend`.
2. Install NodeJS dependencies:
   ```bash
   npm install
   ```
3. Boot the local development server:
   ```bash
   npm run dev
   ```
4. Open the browser and visit: `http://localhost:5173`.
