# course-service

Course CRUD plus enrollments (enroll, list by student/course, drop). Duplicate active enrollments are rejected with 409.

- Port: 8084
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8084/swagger-ui.html (use a JWT from auth-service)
