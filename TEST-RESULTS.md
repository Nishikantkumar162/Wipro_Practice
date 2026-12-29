# Expected Outcomes & Test Results

**Student:** Nishikant Kumar · **Roll number:** 2300032945 · **Date:** 29.12.2026

Results below are from actually running the code. Screenshots for every UI
screen are in [`screenshots/`](screenshots/README.md).

## 1. UI test cases (automated, headless Chromium) — 16/16 PASS

Each page was loaded from its production build and checked for its expected
content before the screenshot was taken.

| # | Test case | Expected outcome | Result |
|---|---|---|---|
| 1 | Capstone login page loads | Sign-in form + demo accounts shown | PASS |
| 2 | Capstone Demo Mode login | Dashboard with stat cards (6 students, 4 faculty, 5 courses…) | PASS |
| 3 | Capstone Students page | Student table with search + Add/Edit/Delete | PASS |
| 4 | Capstone Courses page | Course list + enrollment | PASS |
| 5 | Capstone Attendance page | Marking form + % summary | PASS |
| 6 | Capstone Results page | Marks entry, total/grade, report | PASS |
| 7 | Capstone Notifications page | Event notification list | PASS |
| 8 | React lab Home | Welcome component + navigation | PASS |
| 9 | React lab Students | StudentCard list (5 records) | PASS |
| 10 | React lab Exercises | Counter, marks calculator, search, refs, lifecycle, HOC/render props | PASS |
| 11 | React lab Register | Controlled + uncontrolled forms with validation | PASS |
| 12 | React lab Backend CRUD | API page, labelled local demo fallback | PASS |
| 13 | Angular Home | Header/Footer/Home + routing | PASS |
| 14 | Angular Students | Filterable student list | PASS |
| 15 | Angular Material Dashboard | MatTable + paginator + CRUD | PASS |
| 16 | Angular Add Student | Template-driven + reactive forms | PASS |

## 2. Build test cases — all PASS

| Project | Command | Expected outcome | Result |
|---|---|---|---|
| Capstone frontend | `npm run build` | Vite build succeeds (~196 kB JS) | PASS |
| React lab | `npm run build` | Vite build succeeds (~186 kB JS) | PASS |
| Angular lab | `ng build` | Bundle generation complete | PASS |
| TypeScript lab | `npx tsc --noEmit` | No type errors (strict mode) | PASS |

## 3. Node.js lab API test cases — PASS

Server: `node server.js` (built-in `http` module only)

| Request | Expected | Actual |
|---|---|---|
| `GET /health` | 200 `{"status":"UP",...}` | PASS |
| `GET /students` | 200, 5 student records | PASS |
| `GET /students/2` | 200, Priya Nair record | PASS |
| `GET /students/99` | 404 `{"error":"Student 99 not found"}` | PASS |
| `node demos.js` | Buffer, fs and stream demos print student data | PASS |

## 4. TypeScript lab expected output — PASS

```
Class average: 79.20 | Passed: 5/5
Topper: Sneha Patel
Grade for 92: A | Grade for 45: D | Grade for 30: F (Fail)
#6 Meera Iyer ... Thesis: "Machine Learning for Attendance Systems"
Course CS501: Advanced TypeScript (4 credits)
```

## 5. Backend (Spring Boot) test cases

JUnit 5 + Mockito + MockMvc tests are included in the code:

- Monolith: `StudentServiceTest` (create, retrieve, not-found, duplicate,
  invalid marks, delete) + MockMvc integration tests on H2.
- Capstone: auth-service (register/login/duplicate), student-service
  (CRUD + Kafka publish + broker-down), result-service (grade bands/report),
  MockMvc security test (unauthorised → 401, wrong role → 403).

Expected outcome when run with `mvn test` in each service: **BUILD SUCCESS**,
all tests green. Expected API behaviour (also in the Postman collection):

| Scenario | Expected |
|---|---|
| `POST /api/auth/login` admin/admin123 | 200 + JWT token |
| Request without JWT | 401 Unauthorized |
| STUDENT role tries DELETE | 403 Forbidden |
| Create student (valid) | 201 + student JSON; Kafka event published |
| Create duplicate roll number/email | 409 Conflict |
| Marks outside 0–100 / invalid email | 400 with field errors |
| Get non-existent student | 404 with structured error body |
| Course-service down → `GET /api/students/{id}/courses` | Circuit breaker fallback response |
| Eureka dashboard (8761) | All services registered UP |
| Swagger UI (`/swagger-ui.html`) | All endpoints documented and executable |

> Note: Maven tests were not executed in the authoring environment (no access
> to Maven Central there); Java sources were syntax-checked (171 files parse
> cleanly) and all POM/YAML/JSON validated. Run `mvn test` locally to record
> the green build as final evidence.
