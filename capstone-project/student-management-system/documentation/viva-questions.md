# Viva Questions & Answers

**Q1. Why microservices instead of a monolith?**
Each capability (auth, students, courses, attendance, results, notifications) is an
independent Spring Boot service with its own database schema, so services can be
developed, deployed and scaled independently, and one failure (e.g. notifications)
does not bring down the whole system. The trade-off is operational complexity,
managed here with Eureka discovery, an API gateway and Docker Compose.

**Q2. What does the API gateway do?**
Single entry point on port 8080. It routes `/api/**` paths to services using
load-balanced `lb://` URIs resolved through Eureka, and applies CORS for the React
app. Clients never need to know individual service ports.

**Q3. How does service discovery work?**
Each service registers with Eureka on startup (`@EnableEurekaServer` on the registry,
Eureka client in every service). The gateway and Feign clients look services up by
name, so instances can move/scale without config changes.

**Q4. How is authentication implemented?**
auth-service verifies the BCrypt-hashed password and issues a signed JWT (HS256)
with username, email and role claims. Every other service validates the JWT locally
with the shared secret in a stateless Spring Security filter - no session and no
per-request database lookup. Passwords are never stored in plain text.

**Q5. How is authorisation enforced?**
`@PreAuthorize` on controller methods: reads for ADMIN/FACULTY/STUDENT, writes for
ADMIN/FACULTY, deletes for ADMIN only. The React UI also hides actions the role
cannot perform, but the backend is the real enforcement point.

**Q6. Why database-per-service? What about joins?**
Loose coupling: a service owns its data and schema. Cross-service references are IDs
(`student_id`, `course_id`), and data is combined via API calls (Feign) or events
(Kafka), not SQL joins across schemas.

**Q7. Where is Kafka used and why?**
When a student is created, student-service publishes a `StudentRegistered` event to
the `student-events` topic; notification-service consumes it and stores a
notification. This decouples notification creation from student registration -
publishing is fire-and-forget, so a broker outage never fails student creation.

**Q8. What is the circuit breaker protecting?**
`GET /api/students/{id}/courses` calls course-service via OpenFeign. Resilience4J
opens the circuit after repeated failures and the fallback returns an empty list
instead of cascading errors/timeouts to the caller.

**Q9. How do JPA entities map to tables?**
`@Entity`/`@Table` classes with `@Id @GeneratedValue(IDENTITY)`, column constraints
(unique roll number/email/course code), and Spring Data JPA repositories providing
CRUD, derived queries (e.g. `findByDepartmentContainingIgnoreCase...`) and
pagination/sorting via `Pageable`.

**Q10. How are total marks and grade computed?**
On the server in result-service: total = internal (0-40) + external (0-60), grade
bands A+ ≥90 ... F <40. The client cannot forge a grade; Bean Validation rejects
out-of-range marks with a structured 400 error.

**Q11. How are errors handled consistently?**
A `@RestControllerAdvice` global handler in each service returns a structured
`ApiError` (timestamp, status, message, path, field errors): 404 not found,
409 duplicates, 400 validation, 403 forbidden, 401 from the security entry point.

**Q12. How does the React frontend talk to the backend?**
Axios-free `fetch` API client using `VITE_API_BASE_URL` (gateway), attaching the JWT
from `localStorage` as a Bearer token. `AuthContext` holds the user/role,
`ProtectedRoute` guards pages, and role checks hide write actions for students.

**Q13. What is Demo Mode in the frontend?**
If the backend is unreachable, the API client falls back to seeded localStorage data
and shows a "Demo Mode" banner, so the UI can be demonstrated standalone. HTTP
errors (401/409) are still surfaced - only network failures trigger the fallback.

**Q14. What testing is included?**
JUnit 5 + Mockito unit tests: auth register/login (including duplicate and wrong
password), student create/get/not-found/delete (including Kafka publish and
broker-down behaviour), result grade computation and report averaging, plus a
MockMvc test verifying authorised/unauthorised access to the student API.

**Q15. How would you run/scale this in production?**
Docker Compose here; in production: container orchestration (Kubernetes), managed
MySQL/Kafka, secrets via environment/secret manager (especially `JWT_SECRET`),
HTTPS at the gateway, centralised logging/tracing, and multiple instances per
service behind Eureka/gateway load balancing.
