# Demo Script (viva walkthrough, ~10 minutes)

## Before the demo
1. Start infrastructure + backend (see root README) **or** just the frontend -
   Demo Mode covers the UI if the backend is down. Ideally demo live, keep Demo
   Mode as the safety net.
2. Open: frontend http://localhost:5173, Eureka http://localhost:8761,
   one Swagger UI (e.g. http://localhost:8082/swagger-ui.html), Postman collection.

## Walkthrough
1. **Architecture (1 min):** Show the Mermaid diagram in `documentation/architecture.md`.
   Point out gateway, Eureka, database-per-service, Kafka, circuit breaker.
2. **Service discovery (30s):** Eureka dashboard - all 8 services registered UP.
3. **Login + JWT (1 min):** Log in as `admin/admin123`. In Postman, run
   *Auth > Login*, show the JWT, decode the payload (sub/role/exp) briefly.
   Try a request without the token -> 401. Log in as `student/student123` in the UI
   and show write buttons are hidden (role-based UI + `@PreAuthorize`).
4. **Student CRUD + Kafka (2 min):** As admin, add a new student in the UI.
   Open **Notifications** - a `StudentRegistered` notification appeared
   (student-service -> Kafka `student-events` -> notification-service).
   Search students by department/name.
5. **Course registration (1.5 min):** Courses page: add a course, enroll the new
   student, try enrolling again -> duplicate rejected (409). Drop the enrollment.
6. **Attendance (1.5 min):** Mark attendance PRESENT/ABSENT for a few dates,
   open the summary - overall % and per-course % with progress bar.
7. **Results (1.5 min):** Enter internal (≤40) + external (≤60) marks; show total
   and grade computed on the server. Open the semester report (average + overall grade).
   Try internal = 50 -> validation error from the backend.
8. **Resilience (1 min, optional):** Stop course-service, call
   `GET /api/students/1/courses` - circuit-breaker fallback returns `[]` instead of
   an error. Restart it and show real enrollments again.
9. **Tests (30s):** `mvn test` in auth/student/result services - unit tests for
   login/register, student CRUD + Kafka, grade computation, MockMvc security test.
10. **Close:** Evaluation-criteria mapping in the root README; mention Docker Compose
    one-command startup.

## If something fails live
- Backend down -> frontend Demo Mode (banner is visible; data is seeded locally).
- A service not in Eureka -> check it started after Eureka; wait ~30s for registration.
- 401 in Postman -> re-run Login to refresh `{{token}}`.
