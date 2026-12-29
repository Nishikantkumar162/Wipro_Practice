# api-gateway

Single entry point (port 8080). Routes /api/** to services via Eureka load balancing; CORS enabled for the React app on localhost:5173. JWTs are validated by each downstream service.

- Port: 8080
- Run locally (H2): `mvn spring-boot:run -Dspring-boot.run.profiles=local`
- Run with MySQL: set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` (see `application.yml`) and run `mvn spring-boot:run`.
- Swagger UI: http://localhost:8080/swagger-ui.html (use a JWT from auth-service)
