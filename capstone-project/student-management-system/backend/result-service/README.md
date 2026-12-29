# result-service

Exam results. Internal marks out of 40 + external out of 60; total and grade are computed on the server. Report endpoint returns a student's results with average and overall grade.

- Port: 8086
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8086/swagger-ui.html (use a JWT from auth-service)
