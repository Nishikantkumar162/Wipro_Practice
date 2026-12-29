# Wipro TalentNext — Lab Practice Exercises & Capstone Project

**Student:** Nishikant Kumar · **Roll number:** 2300032945
**Submission date:** 30.12.2026
**Capstone title (individual):** Student Management System

This single repository contains, as instructed:

1. **All hands-on lab practice exercises** — backend (Spring Boot / microservices),
   React, Node.js, TypeScript and Angular.
2. **The individual Capstone Project** — an end-to-end Student Management System
   (React frontend + Spring Boot microservices backend).

## Repository structure

```
Wipro_Practice/
├── lab-exercises/
│   ├── backend/
│   │   ├── monolith-student-management/   Spring REST, JPA/MySQL, advanced JPA,
│   │   │                                  exceptions, validation, testing, OpenAPI
│   │   └── microservices/                 Student/Course/Marks services, Eureka,
│   │                                      API Gateway, Resilience4J, Kafka
│   ├── react/student-react-app/           React components → Router/Context/API CRUD
│   ├── nodejs/                            Node http server, modules, buffers, streams, fs
│   ├── typescript/                        TypeScript fundamentals, classes, interfaces
│   ├── angular/student-angular-app/       Angular binding, directives, forms, Material
│   └── genai-evaluation/                  GenAI test cases, debugging, SQL, code review
└── capstone-project/
    └── student-management-system/         Capstone: frontend, 9 backend services,
                                           database scripts, Postman, documentation
```

Each folder has its own README mapping **every exercise** to the exact file,
endpoint or route that implements it, with run commands.

## Capstone — Student Management System

Centralised management of student profiles, course registration, attendance and
exam results. A student logs in, registers for courses, checks attendance
percentage and views semester results; faculty/admin manage the records.

- **Frontend:** React 18 + Vite + React Router — login/register, protected
  routes, role-based UI, dashboard, Students/Faculty/Courses CRUD, enrollment,
  attendance + summary, results + report, notifications. Includes a clearly
  labelled **Demo Mode** so the UI is demonstrable even without the backend.
- **Backend:** Spring Boot 3.3.5 / Java 21 microservices — Auth (Spring Security
  + JWT, BCrypt, ADMIN/FACULTY/STUDENT roles), Student, Faculty, Course +
  Enrollment, Attendance, Result, Notification, plus Eureka discovery and
  Spring Cloud API Gateway.
- **Data & messaging:** MySQL 8 (one schema per service, H2 local/test profile),
  Spring Data JPA, Apache Kafka (`student-events`: student-service produces,
  notification-service consumes), Resilience4J circuit breaker on the
  student → course Feign call.
- **Quality:** Bean Validation, global exception handling, springdoc
  OpenAPI/Swagger, JUnit 5 + Mockito + MockMvc tests, Postman collection,
  Docker Compose, architecture/ER diagrams, demo script and viva Q&A.

Details, run instructions (Docker Compose / local Maven / H2 / frontend-only),
demo credentials and the evaluation-criteria mapping:
[`capstone-project/student-management-system/README.md`](capstone-project/student-management-system/README.md)

## Lab exercises at a glance

| Area | Covers | Start here |
|---|---|---|
| Backend monolith | REST CRUD, JPA + MySQL, pagination/sorting, relationships (1-1, 1-N, N-N), JPQL, custom exceptions, validation, JUnit/Mockito/MockMvc, Swagger | [`lab-exercises/backend/README.md`](lab-exercises/backend/README.md) |
| Backend microservices | Student 8081 / Course 8082 / Marks 8083, Eureka, Gateway routing, OpenFeign + LoadBalancer, Resilience4J fallback, Kafka producer/consumer | [`lab-exercises/backend/microservices/README.md`](lab-exercises/backend/microservices/README.md) |
| React | Components/JSX, props/state, events/refs/lifecycle, controlled + uncontrolled forms, HOC, render props, Context, Router (nested/dynamic/protected), API integration | [`lab-exercises/react/student-react-app/README.md`](lab-exercises/react/student-react-app/README.md) |
| Node.js | http server returning student JSON, modules, npm, buffers, streams, file system | [`lab-exercises/nodejs/README.md`](lab-exercises/nodejs/README.md) |
| TypeScript | Types, arrays, functions, loops, Student class, inheritance, interfaces | [`lab-exercises/typescript/README.md`](lab-exercises/typescript/README.md) |
| Angular | CLI structure, binding, directives/pipes, @Input/@Output, lifecycle, services/DI, routing, HttpClient, template + reactive forms, Material dashboard | [`lab-exercises/angular/student-angular-app/README.md`](lab-exercises/angular/student-angular-app/README.md) |
| GenAI evaluation | API test cases, exception debugging, SQL verification, code review, mini-project checklist | [`lab-exercises/genai-evaluation/README.md`](lab-exercises/genai-evaluation/README.md) |

## Prerequisites

- Java 21 + Maven 3.9+ (backend services)
- Node.js 18+ + npm (React / Angular / TypeScript / Node labs)
- MySQL 8 and Kafka — or just Docker: each microservices/capstone folder has a
  `docker-compose.yml`. Every Spring Boot service also has an H2 `local`
  profile (`mvn spring-boot:run -Dspring-boot.run.profiles=local`) so it runs
  with no database setup.

## Quick demo path (capstone)

```bash
cd capstone-project/student-management-system
docker compose up --build        # MySQL, Kafka, all services, frontend
# Frontend http://localhost:5173 · Gateway http://localhost:8080 · Eureka http://localhost:8761
# Login: admin / admin123   (also faculty/faculty123, student/student123)
```

No Docker? Run only the frontend — it falls back to Demo Mode with seeded data:

```bash
cd capstone-project/student-management-system/frontend/student-management-frontend
npm install && npm run dev
```
