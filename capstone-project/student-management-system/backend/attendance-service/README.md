# attendance-service

Mark attendance and compute attendance percentage overall and per course.

- Port: 8085
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8085/swagger-ui.html (use a JWT from auth-service)
