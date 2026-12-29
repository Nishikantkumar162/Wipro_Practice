# notification-service

Consumes StudentRegistered events from Kafka topic student-events and stores them as notifications.

- Port: 8087
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8087/swagger-ui.html (use a JWT from auth-service)
