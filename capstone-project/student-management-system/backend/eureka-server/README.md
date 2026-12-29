# eureka-server

Service registry. Dashboard at http://localhost:8761

- Port: 8761
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8761/swagger-ui.html (use a JWT from auth-service)
