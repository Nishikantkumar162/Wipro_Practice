# Student Management System - Capstone Project

**Wipro TalentNext Capstone** · Individual project · Nishikant Kumar (Roll No. 2300032945) · End-to-end frontend + backend

A centralised system to manage student profiles, academic information, course
registration, attendance and exam results. A student logs in, registers for courses,
checks their attendance percentage and views semester results; faculty and admins
manage the records.

## Architecture

React SPA -> API Gateway (8080) -> 7 Spring Boot microservices discovered via Eureka
(8761), each with its own MySQL schema. student-service publishes `StudentRegistered`
events to Kafka, consumed by notification-service, and calls course-service via
OpenFeign guarded by a Resilience4J circuit breaker. Full diagram, endpoint table and
ER design: [`documentation/architecture.md`](documentation/architecture.md).

| Service | Port | | Service | Port |
|---|---|---|---|---|
| eureka-server | 8761 | | course-service | 8084 |
| api-gateway | 8080 | | attendance-service | 8085 |
| auth-service | 8081 | | result-service | 8086 |
| student-service | 8082 | | notification-service | 8087 |
| faculty-service | 8083 | | frontend (React) | 5173 |

## Tech stack

Java 21 · Spring Boot 3.3.5 · Spring Cloud 2023.0.3 (Eureka, Gateway, OpenFeign) ·
Spring Security 6 + JWT (JJWT 0.12.6, BCrypt) · Spring Data JPA · MySQL 8
(H2 local/test profile) · Apache Kafka · Resilience4J 2.2.0 · springdoc-openapi ·
JUnit 5/Mockito/MockMvc · React 18 + Vite + React Router · Docker Compose

## Demo credentials

Seeded by auth-service on first startup (passwords BCrypt-encoded at runtime):

| Username | Password | Role |
|---|---|---|
| `admin` | `admin123` | ADMIN |
| `faculty` | `faculty123` | FACULTY |
| `student` | `student123` | STUDENT |

## How to run

### Option A - Full Docker Compose (everything)
```bash
cd student-management-system
docker compose up --build
```
Frontend http://localhost:5173 · Gateway http://localhost:8080 · Eureka http://localhost:8761

### Option B - Compose infrastructure + local Maven services (recommended for viva)
```bash
docker compose up -d mysql kafka          # MySQL 8 + Kafka (KRaft)
# then start services in this order, one terminal each:
cd backend/eureka-server       && mvn spring-boot:run
cd backend/api-gateway         && mvn spring-boot:run
cd backend/auth-service        && mvn spring-boot:run
cd backend/student-service     && mvn spring-boot:run
cd backend/faculty-service     && mvn spring-boot:run
cd backend/course-service      && mvn spring-boot:run
cd backend/attendance-service  && mvn spring-boot:run
cd backend/result-service      && mvn spring-boot:run
cd backend/notification-service && mvn spring-boot:run
# frontend:
cd frontend/student-management-frontend && npm install && npm run dev
```

### Option C - No MySQL/Kafka (H2 profile)
Each business service can run standalone on in-memory H2:
`mvn spring-boot:run -Dspring-boot.run.profiles=local`
(student creation still works if Kafka is down - event publishing is fire-and-forget.)

### Frontend only (Demo Mode)
`npm install && npm run dev` with no backend: the UI falls back to clearly-labelled
**Demo Mode** with seeded local data, so every screen is demonstrable standalone.
Use "Continue in Demo Mode" or the demo credentials above.

### Configuration (environment variables)
`DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (per-service MySQL schema),
`EUREKA_SERVER_URL`, `KAFKA_BOOTSTRAP_SERVERS`, `JWT_SECRET` (≥32 chars; dev default
provided - change it outside local dev), `VITE_API_BASE_URL` (frontend, default
`http://localhost:8080`).

## API summary

All calls go through the gateway with `Authorization: Bearer <JWT>` (except
register/login). Roles: reads ADMIN/FACULTY/STUDENT, writes ADMIN/FACULTY,
deletes ADMIN only.

- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- **Students:** CRUD `/api/students`, `GET /api/students/search`, `GET /api/students/{id}/courses`
- **Faculty:** CRUD `/api/faculty`
- **Courses:** CRUD `/api/courses`; enrollments `POST/GET /api/enrollments`,
  `/student/{id}`, `/course/{id}`, `PATCH /{id}/drop`
- **Attendance:** CRUD `/api/attendance`, `GET /api/attendance/student/{id}/summary`
- **Results:** CRUD `/api/results`, `GET /api/results/student/{id}/report`
  (internal /40 + external /60, total & grade computed server-side)
- **Notifications:** `GET /api/notifications`, `PATCH /{id}/read`

Postman collection (login saves the token automatically):
`postman/Student-Management-System.postman_collection.json`.
Swagger UI per service: `http://localhost:<port>/swagger-ui.html`.
Database DDL + seed data: `database/schema.sql`, `database/seed-data.sql`.

## Tests
```bash
cd backend/auth-service    && mvn test   # register/login logic
cd backend/student-service && mvn test   # CRUD, Kafka publish, MockMvc security
cd backend/result-service  && mvn test   # grade computation, report
```

## Project structure
```
student-management-system/
  frontend/student-management-frontend/   React SPA
  backend/                                9 Maven projects (eureka, gateway, 7 services)
  database/                               schema.sql, seed-data.sql
  documentation/                          architecture, demo script, viva Q&A, screenshots guide
  postman/                                API collection
  docker-compose.yml                      MySQL + Kafka + all services + frontend
```

## Evaluation criteria mapping

| Criterion | Where it is implemented |
|---|---|
| Frontend (15) | React SPA: login/register, protected routes, role-based UI, dashboard, CRUD + search, enrollment, attendance %, results report, notifications, loading/error states, Demo Mode |
| Microservices (20) | 7 business services + Eureka discovery + API gateway routing, database-per-service, Feign inter-service call, Resilience4J circuit breaker |
| JWT security (10) | auth-service issues JWTs (BCrypt passwords); every service validates statelessly; role rules reads/writes/deletes |
| Database & REST (15) | JPA entities/repositories, MySQL schemas, DTOs + Bean Validation, pagination/sorting/search, structured error responses, OpenAPI |
| Kafka (10) | `StudentRegistered` producer in student-service, consumer in notification-service, fire-and-forget publishing |
| Testing (10) | JUnit 5 + Mockito unit tests (auth, student, result) + MockMvc security test |
| Documentation & demo | architecture.md (Mermaid + ER), demo-script.md, viva-questions.md, Postman collection, Docker Compose |

## Screenshots (expected outcomes)

Captured by running the application. See also the root [`TEST-RESULTS.md`](../../TEST-RESULTS.md).

### Login page — sign in with admin/faculty/student accounts or Demo Mode

![Login page — sign in with admin/faculty/student accounts or Demo Mode](screenshots/01-capstone-login.svg)

### Dashboard — stat cards for students, faculty, courses, enrollments, departments, notifications

![Dashboard — stat cards for students, faculty, courses, enrollments, departments, notifications](screenshots/02-capstone-dashboard.svg)

### Students — table with search and Add/Edit/Delete (CRUD)

![Students — table with search and Add/Edit/Delete (CRUD)](screenshots/03-capstone-students.svg)

### Courses — course list and student enrollment

![Courses — course list and student enrollment](screenshots/04-capstone-courses.svg)

### Attendance — mark attendance and view percentage summary

![Attendance — mark attendance and view percentage summary](screenshots/05-capstone-attendance.svg)

### Results — internal/external marks with computed total and grade

![Results — internal/external marks with computed total and grade](screenshots/06-capstone-results.svg)

### Notifications — Kafka student-registration events

![Notifications — Kafka student-registration events](screenshots/07-capstone-notifications.svg)
