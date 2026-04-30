# EcoTrack: Application Manual & Technical Report

## 1. Executive Summary
**EcoTrack** is a high-performance environmental monitoring platform designed to gamify civic responsibility. It leverages AI-driven waste detection and predictive analytics to help citizens identify, report, and monitor environmental hazards while providing administrators with the tools needed to manage resources and forecast trends.

---

## 2. User Roles & Features

### A. Citizens (Regular Users)
The primary role of the citizen is to act as a "Green Warrior," logging waste in their community and tracking their personal environmental impact.

*   **Dashboard:** A birds-eye view of personal stats, including total reports submitted, eco-points earned, and carbon avoided.
*   **Report Submission:** 
    *   **Feature:** Integrated file upload for reporting waste.
    *   **AI Integration:** A mock AI engine analyzes the uploaded image, categorizing it (Plastic, Metal, Organic, etc.) automatically.
    *   **GPS Logging:** Users can pin their exact location using browser geolocation APIs.
*   **Detailed Reports:** A chronological table view of all past submissions, allowing users to track the status (Verified, Pending, Rejected) of their contributions.
*   **Environmental Analytics:** 
    *   **Visualizations:** Interactive Bar and Area charts showing waste distribution and eco-point growth.
    *   **AI Impact Narrative:** A dynamically generated personal summary of environmental influence.
    *   **Carbon Matrix:** A historical breakdown mapping waste reported to estimated carbon offsets.
*   **AI Eco-Bot:** A persistent chat interface for asking sustainability questions or getting tips on waste management.
*   **Global Settings:** Personalization options including account security and a platform-wide **Dark Mode** toggle.

### B. Environmental Oversight (Admins)
Admins have access to macro-level data and operational tools to verify citizen reports and optimize collection efforts.

*   **Control Center:** High-level summary of report volume, active reporter counts, and system-wide verification rates.
*   **User Submissions:** A management console to review, approve, or reject incoming reports from citizens.
*   **User Directory:** A searchable database of all registered members, tracking their roles and total impact scores.
*   **System Analytics:** Advanced Recharts dashboards showing platform-wide waste breakdowns and verification efficacy.
*   **AI Predictions:** 
    *   **Forecasting:** A 6-month projection of waste trends as predicted by the EcoTrack AI model.
    *   **Strategy Cards:** Actionable insights for logistics optimization, risk control, and user retention.

---

## 3. Technology Stack

### Core Frameworks
*   **React 18 + Vite:** Used for building a fast, component-based Single Page Application (SPA). Vite provides the build toolchain and development server.
*   **Express (Backend):** A lightweight Node.js server handling API routing and authentication.

### UI & Styling
*   **Tailwind CSS:** The primary styling engine, utilizing utility-first classes for a responsive, modern "Natural Green" aesthetic.
*   **Dark Mode (Class Strategy):** Implemented via a global theme context that toggles the `.dark` class on the root element.
*   **Lucide React:** Used for the entire icon system, ensuring visual consistency across the app.

### Visualizations & Motion
*   **Recharts:** Used for all data visualizations (Bar, Line, Area, and Pie charts). It allows for complex, responsive, and interactive data representations.
*   **Motion (formerly Framer Motion):** Handles all component entry/exit animations, page transitions, and the smooth expandable sidebar interactions.

### State Management & Security
*   **Context API:**
    *   `AuthContext`: Manages user login states, tokens, and role-based access control (RBAC).
    *   `ThemeContext`: Manages the global dark/light appearance preference.
*   **React Router v6:** Manages app-wide navigation and protects routes based on authentication status.

---

## 4. Design Philosophy
The application follows a **"Natural Modern"** design language, characterized by:
1.  **Card-Based Layouts:** Soft-rounded edges (`rounded-[3rem]`) to create a friendly, accessible feel.
2.  **Color Theory:** Usage of Forest Dark (`#064e3b`) and Leaf Green (`#16a34a`) to reinforce the environmental mission.
3.  **Density:** High-density data views for admins, while maintaining clean, legible spacing for citizens.
4.  **Micro-Interactions:** Hover-induced scaling and shadow transitions to guide user focus toward interactive elements.

---

## 5. Database Architecture

EcoTrack utilizes a relational database structure designed for data integrity and efficient role-based querying.

### A. Table: `users`
This table is the core identity provider for the application.
*   **`id` (SERIAL PRIMARY KEY):** Unique identifier for each user.
*   **`username` (VARCHAR):** Unique handle for platform identity.
*   **`email` (VARCHAR):** Unique contact and login identifier.
*   **`password_hash` (TEXT):** Securely hashed credentials.
*   **`role` (VARCHAR):** Defines permissions (`user` vs `admin`).
*   **`eco_points` (INTEGER):** Running balance of points earned through verified reporting.
*   **`created_at` (TIMESTAMP):** Registration date for auditing and join-date tracking.

### B. Table: `reports`
Captures civic environmental contributions.
*   **`id` (SERIAL PRIMARY KEY):** Unique report ID.
*   **`user_id` (FOREIGN KEY):** Link to the `users` table, identifying the contributor.
*   **`waste_type` (VARCHAR):** Categorization (e.g., Plastic, Metal, Organic).
*   **`description` (TEXT):** User-provided details about the hazard.
*   **`image_url` (TEXT):** Link to proof-of-report evidence.
*   **`latitude / longitude` (DECIMAL):** Precise geolocation for resource dispatching.
*   **`status` (VARCHAR):** The workflow gate (`pending`, `verified`, `rejected`).
*   **`reported_at` (TIMESTAMP):** Chronological logging for audit trails.

### C. Table: `analytics`
Stores calculated environmental influence metrics.
*   **`id` (SERIAL PRIMARY KEY):** Unique entry ID.
*   **`user_id` (FOREIGN KEY):** Associate impact with a specific citizen.
*   **`carbon_offset` (DECIMAL):** Estimated kg of CO2 avoided based on report verification.
*   **`waste_weight_kg` (DECIMAL):** Estimated mass of materials captured.
*   **`recorded_at` (TIMESTAMP):** Tracking date for historical time-series charts.

### D. Table: `eco_points_log`
Provides a transparent audit trail for gamification.
*   **`id` (SERIAL PRIMARY KEY):** Entry identifier.
*   **`user_id` (FOREIGN KEY):** Link to the recipient.
*   **`points_change` (INTEGER):** Delta of points (positive for rewards).
*   **`reason` (TEXT):** Description of the earning event (e.g., "Report Verified").
*   **`created_at` (TIMESTAMP):** Logging time.

---

## 6. AI Microservice Architecture

The **EcoTrack AI Engine** is built as an independent microservice using the **Python FastAPI** framework. This decoupled architecture allows for specialized scaling and optimized performance for machine learning inference tasks.

*   **Independent Engine:** Operates as a RESTful service handling `/api/classify-waste` (for image analysis) and `/api/chat` (for the Eco-Bot assistant).
*   **Asynchronous Nature:** FastAPI's `async/await` support allows the engine to handle multiple concurrent requests without blocking the main event loop, which is critical for real-time chat interactions.
*   **Pydantic Validation:** All incoming payloads and outgoing responses are strictly validated using Pydantic models, ensuring data integrity and providing automatic documentation.
*   **Mock Intelligence:** In the current version, the classification logic utilizes a weighted probability engine to simulate AI categories and confidence scores, providing a functional prototype for the user experience.

---

## 7. API Route Specifications (The Contract)

Below is the core communication contract defining how the React frontend interacts with the server layers.

| Module        | Endpoint                  | Method | Description                                      |
| :---          | :---                      | :---   | :---                                             |
| **Auth**      | `/api/auth/register`      | POST   | Register a new user with role assignment.        |
|               | `/api/auth/login`         | POST   | Authenticate and receive a JWT token.            |
| **Reports**   | `/api/reports`            | POST   | Submit new waste evidence with GPS coords.       |
|               | `/api/reports`            | GET    | (Admin) View all system-wide submissions.        |
|               | `/api/reports/stats`      | GET    | (Admin) Fetch predictive stats and user metrics. |
| **AI**        | `/ai-api/classify-waste`  | POST   | Analyze image and return waste category.         |
|               | `/ai-api/chat`            | POST   | Contextual responses for the sustainability bot. |

---

## 8. Security & Data Privacy Posture

EcoTrack follows standard security best practices to protect user data and maintain platform trust.

*   **Credential Hashing:** User passwords are never stored in plain text. We utilize **bcryptjs** with a salt factor of 10 to ensure one-way cryptographic hashing.
*   **Stateless Authorization:** The platform uses **JSON Web Tokens (JWT)**. Once logged in, the server issues a signed token containing the user's ID and role, which the client provides in the `Authorization: Bearer` header for subsequent requests.
*   **Role-Based Access Control (RBAC):** Middleware checks verify user roles before granting access to `/admin` prefixed routes.
*   **GPS Privacy:** User coordinates are used solely for environmental resource mapping. Data is processed locally in the browser via Geolocation APIs and stored as simple decimals to prevent excessive metadata exposure.

---

## 9. Infrastructure & Deployment Strategy

The platform is designed for a multi-cloud deployment strategy to ensure high availability and separation of concerns.

*   **Frontend Layer:** Deployed on **Vercel** or **Netlify** for edge-optimized delivery of static assets and seamless CI/CD integration.
*   **Node.js API Layer:** Hosted on **Render** or **Heroku** within a containerized environment, connected to the primary data store.
*   **AI Microservice:** Deployed as a separate instance on **Railway** or **Render**, allowing the CPU-intensive AI tasks to scale independently from the core business logic.
*   **Environment Management:** Secure variable management (e.g., `JWT_SECRET`, `AI_SERVICE_URL`) is handled through the deployment platform's dashboard, ensuring secrets are never committed to version control.

---

## 10. Testing & Future Roadmap

### Testing Strategy
*   **Backend:** Unit tests using **Jest** and supertest to verify API surface responses and middleware logic.
*   **Frontend:** End-to-end (E2E) testing with **Cypress** to simulate user workflows like report submission and dashboard navigation.

### Future Roadmap
1.  **Database Persistence:** Transition from the current sandbox in-memory store to a persistent **PostgreSQL** cloud database (e.g., Supabase or Neon) for production-grade data durability.
2.  **ML Model Deployment:** Replace the current mock AI classification with a trained **TensorFlow** or **PyTorch** model hosted on AWS SageMaker or as a Google Cloud Function.
3.  **Real-time GPS Heatmap:** Integration of a real-time Leaflet.js or Google Maps overlay for administrators to visualize waste clusters across the city.
4.  **Mobile App Extension:** Using React Native to provide a native mobile experience for citizens reporting waste on the go.

