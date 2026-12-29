# Architecture - Student Management System

## Problem statement

Institutions need one centralised system to manage student profiles, academic
information, course registration, attendance and exam results, instead of scattered
spreadsheets and registers. **Scenario:** a student logs in, registers for courses,
checks their attendance percentage, and views semester results; faculty/admin manage
the underlying records.

## System diagram

```mermaid
flowchart LR
    UI[React SPA<br/>Vite, port 5173] -->|REST + JWT| GW[API Gateway<br/>Spring Cloud Gateway, 8080]
    GW -->|lb://| AUTH[auth-service 8081]
    GW -->|lb://| STU[student-service 8082]
    GW -->|lb://| FAC[faculty-service 8083]
    GW -->|lb://| CRS[course-service 8084]
    GW -->|lb://| ATT[attendance-service 8085]
    GW -->|lb://| RES[result-service 8086]
    GW -->|lb://| NOT[notification-service 8087]
    AUTH & STU & FAC & CRS & ATT & RES & NOT & GW -.->|register / discover| EUR[Eureka Server 8761]
    STU -->|Feign + Resilience4J<br/>circuit breaker| CRS
    STU -->|StudentRegistered event| KAFKA[(Kafka<br/>student-events)]
    KAFKA --> NOT
    AUTH --> DB1[(MySQL auth_db)]
    STU --> DB2[(MySQL student_db)]
    FAC --> DB3[(MySQL faculty_db)]
    CRS --> DB4[(MySQL course_db)]
    ATT --> DB5[(MySQL attendance_db)]
    RES --> DB6[(MySQL result_db)]
    NOT --> DB7[(MySQL notification_db)]
```

## Modules

| Module | Port | Responsibility |
|---|---|---|
| eureka-server | 8761 | Service registry / discovery |
| api-gateway | 8080 | Single entry point, routing (`lb://`), CORS for the React app |
| auth-service | 8081 | Register/login, BCrypt passwords, JWT issuing, seeded demo users |
| student-service | 8082 | Student CRUD, search, pagination; Kafka producer; Feign + circuit breaker to course-service |
| faculty-service | 8083 | Faculty CRUD |
| course-service | 8084 | Course CRUD + enrollments (enroll / drop / list) |
| attendance-service | 8085 | Mark attendance, percentage summary overall + per course |
| result-service | 8086 | Results, server-side total/grade, student report |
| notification-service | 8087 | Kafka consumer storing notifications |
| student-management-frontend | 5173 | React 18 SPA, role-based UI, Demo Mode fallback |

Every business service is an independent Maven project with its own MySQL schema
(database-per-service), Spring Security JWT validation, Bean Validation, a global
exception handler returning structured errors, and OpenAPI/Swagger UI.

## Security model

- `auth-service` issues a JWT (HS256, shared secret from `JWT_SECRET`) containing
  `sub` (username), `email` and `role` claims after BCrypt password verification.
- Every business service validates the same JWT with a stateless Spring Security
  filter - no session, no shared database lookup.
- Role rules everywhere: reads `ADMIN/FACULTY/STUDENT`, writes `ADMIN/FACULTY`,
  deletes `ADMIN` only (`@PreAuthorize`). Register/login, Swagger and health are public.
- The React UI mirrors this: write actions are hidden for `STUDENT`, delete for non-`ADMIN`.

## Endpoints (via gateway, http://localhost:8080)

| Method | Path | Service | Roles |
|---|---|---|---|
| POST | `/api/auth/register` | auth | public |
| POST | `/api/auth/login` | auth | public |
| GET | `/api/auth/me` | auth | any |
| POST/GET/PUT/DELETE | `/api/students[/{id}]` | student | write A/F, delete A |
| GET | `/api/students/search?department=&name=` | student | any |
| GET | `/api/students/{id}/courses` | student (Feign) | any |
| POST/GET/PUT/DELETE | `/api/faculty[/{id}]` | faculty | write A/F, delete A |
| POST/GET/PUT/DELETE | `/api/courses[/{id}]` | course | write A/F, delete A |
| POST/GET | `/api/enrollments`, `/student/{id}`, `/course/{id}` | course | write A/F |
| PATCH | `/api/enrollments/{id}/drop` | course | A/F |
| POST/GET/PUT/DELETE | `/api/attendance[/{id}]` | attendance | write A/F, delete A |
| GET | `/api/attendance/student/{id}/summary` | attendance | any |
| POST/GET/PUT/DELETE | `/api/results[/{id}]` | result | write A/F, delete A |
| GET | `/api/results/student/{id}/report` | result | any |
| GET | `/api/notifications` | notification | any |
| PATCH | `/api/notifications/{id}/read` | notification | A/F |

List endpoints accept `page`, `size`, `sort` (e.g. `?page=0&size=20&sort=name,asc`).
Full request examples: `postman/Student-Management-System.postman_collection.json`.
Swagger UI per service: `http://localhost:<port>/swagger-ui.html`.

## Kafka events

| Topic | Producer | Consumer | Payload |
|---|---|---|---|
| `student-events` | student-service (on student create) | notification-service | `{"eventType":"StudentRegistered","studentId":1,"rollNumber":"CS101","name":"Asha Rao","email":"...","department":"CSE"}` |

Publishing is fire-and-forget: if the broker is down, student creation still succeeds
(the failure is logged). The consumer stores each event as a notification row.

## Resilience

`GET /api/students/{id}/courses` calls course-service through OpenFeign (forwarding
the caller's JWT) guarded by a Resilience4J circuit breaker (`courseService`):
sliding window 5, opens at 50% failures for 10s, fallback returns an empty list
instead of failing the request.

## Database design

Database-per-service: `auth_db`, `student_db`, `faculty_db`, `course_db`,
`attendance_db`, `result_db`, `notification_db`. Cross-service references
(`faculty_id`, `student_id`, `course_id`) are plain IDs, not foreign keys, so services
stay independently deployable. DDL: `database/schema.sql`; sample data:
`database/seed-data.sql`.

```mermaid
erDiagram
    USERS { bigint id PK; string username UK; string email UK; string password; string role }
    STUDENTS { bigint id PK; string roll_number UK; string name; string email UK; string department; int semester; string phone; string address }
    FACULTY { bigint id PK; string name; string email UK; string department; string designation; string subject }
    COURSES { bigint id PK; string code UK; string title; string department; int credits; int semester; bigint faculty_id }
    ENROLLMENTS { bigint id PK; bigint student_id; bigint course_id; date enrolled_on; string status }
    ATTENDANCE_RECORDS { bigint id PK; bigint student_id; bigint course_id; date attendance_date; string status }
    RESULTS { bigint id PK; bigint student_id; bigint course_id; int semester; int internal_marks; int external_marks; int total_marks; string grade }
    NOTIFICATIONS { bigint id PK; string event_type; string message; datetime received_at; boolean read_flag }
    FACULTY ||--o{ COURSES : teaches
    STUDENTS ||--o{ ENROLLMENTS : registers
    COURSES ||--o{ ENROLLMENTS : has
    STUDENTS ||--o{ ATTENDANCE_RECORDS : attends
    COURSES ||--o{ ATTENDANCE_RECORDS : recorded_for
    STUDENTS ||--o{ RESULTS : scores
    COURSES ||--o{ RESULTS : assessed_in
```

## Technology stack

Java 21, Spring Boot 3.3.5, Spring Cloud 2023.0.3 (Eureka, Gateway, OpenFeign),
Spring Security 6 + JJWT 0.12.6, Spring Data JPA/Hibernate, MySQL 8 (H2 for
local/test profiles), Apache Kafka, Resilience4J 2.2.0, springdoc-openapi 2.6.0,
JUnit 5 + Mockito + MockMvc, React 18 + Vite + React Router, Docker Compose.
