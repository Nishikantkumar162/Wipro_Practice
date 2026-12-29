# student-service

Student CRUD + search + pagination. Publishes StudentRegistered events to Kafka topic student-events; GET /api/students/{id}/courses calls course-service via Feign guarded by a Resilience4J circuit breaker with fallback.

- Port: 8082
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8082/swagger-ui.html (use a JWT from auth-service)
