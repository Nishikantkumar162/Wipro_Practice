# auth-service

Registration, login and JWT issuing. Seeded users: admin/admin123 (ADMIN), faculty/faculty123 (FACULTY), student/student123 (STUDENT).

- Port: 8081
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8081/swagger-ui.html (use a JWT from auth-service)
