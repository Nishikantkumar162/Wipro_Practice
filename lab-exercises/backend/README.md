# Backend Lab Exercises — Wipro TalentNext

Spring Boot backend practice: first as a **monolith**, then decomposed into
**microservices** with service discovery, an API gateway, inter-service calls
(OpenFeign), a Resilience4J circuit breaker, and Kafka events.

Versions used everywhere: **Java 21, Spring Boot 3.3.5, Spring Cloud 2023.0.3,
springdoc-openapi 2.6.0, resilience4j-spring-boot3 2.2.0**. Maven is assumed
(`mvn` on PATH, or use your IDE's bundled Maven). No Maven wrapper is checked in.

## Layout

```
backend/
├── monolith-student-management/   # one Spring Boot app (port 8080)
└── microservices/
    ├── eureka-server/             # service registry        (8761)
    ├── api-gateway/               # Spring Cloud Gateway    (8080)
    ├── student-service/           # students + Feign + Kafka producer (8081)
    ├── course-service/            # courses                 (8082)
    ├── marks-service/             # marks + Kafka consumer  (8083)
    ├── docker-compose.yml         # MySQL 8.4 + Kafka (KRaft, single node)
    └── db/init.sql                # creates the per-service schemas
```

## Monolith vs microservices

| Aspect | Monolith (`monolith-student-management`) | Microservices (`microservices/`) |
|---|---|---|
| Deployment | One jar, one process | Five jars/processes, each independently deployable |
| Data | One database `studentdb`; JPA relations (`@OneToOne`, `@OneToMany`, `@ManyToMany`) join tables directly | Database-per-service (`student_service_db`, `course_service_db`, `marks_service_db`); services reference each other only by id (e.g. `Student.courseId`), never by foreign key |
| Communication | In-process method calls between service classes | Synchronous HTTP via OpenFeign + Eureka discovery; asynchronous events via Kafka (`student-events`) |
| Entry point | Controllers directly on port 8080 | API gateway on 8080 routes `/api/students/**`, `/api/courses/**`, `/api/marks/**` with `lb://` load-balanced URIs |
| Failure behaviour | One failure can take down the whole app | Circuit breaker returns a fallback when course-service is down; Kafka consumer retries in the background |
| When it fits | Small teams, simple domain, fast to build/test — the right starting point | Independent scaling/ownership per module, at the cost of operational complexity (discovery, gateway, messaging, distributed debugging) |

The monolith is built first because the domain (Student/Department/Course/Marks)
is learned once; the microservices then reuse the same domain split by module
boundary, which is exactly how a real monolith-to-microservices migration proceeds.

## Architecture

```mermaid
flowchart LR
    Client([Client / Postman / curl]) --> GW[api-gateway :8080]
    GW -->|lb://STUDENT-SERVICE| SS[student-service :8081]
    GW -->|lb://COURSE-SERVICE| CS[course-service :8082]
    GW -->|lb://MARKS-SERVICE| MS[marks-service :8083]
    SS -->|OpenFeign + Resilience4J circuit breaker| CS
    SS -->|publish student-events| K[(Kafka :9092)]
    K -->|consume student-events| MS
    SS --- DB1[(student_service_db)]
    CS --- DB2[(course_service_db)]
    MS --- DB3[(marks_service_db)]
    SS -.register.-> EU[eureka-server :8761]
    CS -.register.-> EU
    MS -.register.-> EU
    GW -.discover.-> EU
```

Monolith: `Controller -> Service -> Spring Data JPA Repository -> MySQL (studentdb)`,
with DTO records at the boundary and a `@ControllerAdvice` translating exceptions
into a structured error body.

## Exercise-by-exercise map

### A. Monolith — `monolith-student-management/`
Base package `com.wipro.studentmanagement`. Run: `mvn spring-boot:run`
(MySQL), or without MySQL: `mvn spring-boot:run -Dspring-boot.run.profiles=local` (H2).
Swagger UI: `http://localhost:8080/swagger-ui.html`. Tests: `mvn test`.

| Exercise | Where it is implemented | Endpoint / command |
|---|---|---|
| Student entity (`studentId, studentName, department, email, marks`) | `entity/Student.java` (`department` is a `@ManyToOne Department`, so the name is stored once in `departments`) | — |
| Address `@OneToOne` with Student | `entity/Address.java`, `Student.address` (cascade ALL, orphan removal) | nested `address` object in student JSON |
| Department `@OneToMany` Students | `entity/Department.java` (`mappedBy="department"`), `Student.department` | `GET/POST/DELETE /departments`, `GET /departments/{id}` |
| Student–Course `@ManyToMany` | `Student.courses` + join table `student_course`; `entity/Course.java` (`mappedBy`) | `courseIds` array in student JSON |
| Course module | `entity/Course.java`, `service/CatalogService.java`, `controller/CatalogController.java` | `GET/POST /courses`, `GET/PUT/DELETE /courses/{id}` |
| Marks module | `entity/Marks.java` (`@ManyToOne Student`), `CatalogService`, `CatalogController` | `GET/POST /marks`, `GET /marks/student/{studentId}`, `GET /marks/student/{studentId}/average`, `DELETE /marks/{id}` |
| REST CRUD for students | `controller/StudentController.java` | `POST /students` (201), `GET /students`, `GET /students/{id}`, `PUT /students/{id}`, `DELETE /students/{id}` (204) |
| Spring Data JPA + MySQL config | `src/main/resources/application.properties` (`studentdb`, overridable via `DB_URL`/`DB_USERNAME`/`DB_PASSWORD`); H2 in `application-local.properties` and `src/test/resources/application-test.properties` | `mvn spring-boot:run` / `-Dspring-boot.run.profiles=local` |
| Custom repository queries | `repository/StudentRepository.java`: `findByDepartment` (JPQL on `department.name`), `findByStudentName` (JPQL LIKE), `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan` (derived), plus JPQL `findTopScorers`, `findAverageMarksByDepartment` | `GET /students/search/by-department?department=CSE`, `GET /students/search/by-name?name=asha`, `GET /students/search/marks-greater-than?marks=75` |
| Pagination & sorting | `StudentService.page(...)` / `pageByDepartment(...)` with `PageRequest`/`Sort`; `StudentRepository.findPageByDepartment` | `GET /students/paged/by-name?page=0&size=10`, `GET /students/paged/by-marks?page=0&size=10` (marks desc), `GET /students/paged/by-department?department=CSE&page=0&size=10` |
| Custom exceptions | `exception/StudentNotFoundException.java`, `DuplicateStudentException.java`, `InvalidMarksException.java` (+ `ResourceNotFoundException` for course/department/marks) | duplicate email → 409, missing student → 404, marks outside 0–100 → 400 |
| Global exception handling | `exception/GlobalExceptionHandler.java` (`@ControllerAdvice`) returning `ErrorResponse{timestamp,status,error,message,path,validationErrors}` | any error response, e.g. `GET /students/999999` |
| Bean Validation | `dto/Dtos.java` (`@NotBlank` name/department, `@Email`, `@Min(0) @Max(100)` marks) + `@Valid` in controllers | `POST /students` with `{"studentName":"","email":"bad","marks":140,...}` → 400 with `validationErrors` |
| Service layer | `service/StudentService.java`, `service/CatalogService.java` (controllers never touch repositories) | — |
| OpenAPI / Swagger | `springdoc-openapi-starter-webmvc-ui` in `pom.xml`, `@Tag`/`@Operation` on controllers, `@OpenAPIDefinition` on the main class | `http://localhost:8080/swagger-ui.html`, `http://localhost:8080/v3/api-docs` |
| Unit tests (JUnit 5 + Mockito) | `src/test/java/com/wipro/studentmanagement/service/StudentServiceTest.java` (`@Mock`, `@InjectMocks`, `when/thenReturn`, `verify`: create, retrieve, not-found, duplicate, invalid marks, delete, delete-missing) | `mvn test -Dtest=StudentServiceTest` |
| Integration tests (MockMvc) | `src/test/java/com/wipro/studentmanagement/controller/StudentControllerIntegrationTest.java` (`@SpringBootTest`, `@AutoConfigureMockMvc`, H2 `test` profile: create→fetch→page→delete, validation 400, not-found 404) | `mvn test -Dtest=StudentControllerIntegrationTest` |

Example payloads:

```bash
curl -X POST localhost:8080/courses -H 'Content-Type: application/json' \
  -d '{"courseCode":"CS101","courseName":"Data Structures","credits":4}'
curl -X POST localhost:8080/students -H 'Content-Type: application/json' \
  -d '{"studentName":"Asha Rao","department":"CSE","email":"asha@example.com","marks":88,
       "address":{"street":"1 Main St","city":"Patna","state":"Bihar","postalCode":"800001"},
       "courseIds":[1]}'
curl localhost:8080/students/paged/by-marks?page=0\&size=5
curl -X POST localhost:8080/marks -H 'Content-Type: application/json' \
  -d '{"studentId":1,"subject":"Java","score":91}'
```

### B. Microservices — `microservices/`
Full run-book (run order, curl examples, circuit-breaker and Kafka walkthroughs)
is in [`microservices/README.md`](microservices/README.md).

| Exercise | Where it is implemented | Endpoint / command |
|---|---|---|
| Eureka service registry | `eureka-server/` (`@EnableEurekaServer`, port 8761) | dashboard `http://localhost:8761` |
| API gateway routing + load balancing | `api-gateway/src/main/resources/application.properties` (`lb://STUDENT-SERVICE` etc.) | `http://localhost:8080/api/students`, `/api/courses`, `/api/marks` |
| Independent business services, own schemas | `student-service` (8081, `student_service_db`), `course-service` (8082, `course_service_db`), `marks-service` (8083, `marks_service_db`); each has entity/repository/service/controller CRUD, Eureka client registration, springdoc, H2 `local` profile | direct: `localhost:8081/api/students`, `localhost:8082/api/courses`, `localhost:8083/api/marks` |
| OpenFeign inter-service call | `student-service/.../client/CourseClient.java` (`@FeignClient(name="course-service")`), `@EnableFeignClients` on the main class | `GET /api/students/{id}/with-course` (direct or via gateway) |
| Resilience4J circuit breaker | `@CircuitBreaker(name="courseService", fallbackMethod="courseFallback")` in `student-service/.../service/StudentService.java`; thresholds in its `application.properties` (50% failure rate, window 5, min 5 calls, 10s open, 3 half-open probes) | stop course-service, call `with-course` repeatedly, watch `courseStatus` become `COURSE_SERVICE_UNAVAILABLE_FALLBACK`; state at `localhost:8081/actuator/circuitbreakers` |
| Kafka producer | `student-service/.../kafka/StudentEventProducer.java` publishes to topic `student-events` on student creation (async, failures only logged) | `POST /api/students` |
| Kafka consumer | `marks-service/.../kafka/StudentEventConsumer.java` (`@KafkaListener`, group `marks-service-group`) logs and stores events in `received_student_events` | `GET /api/marks/events` |
| Infrastructure | `microservices/docker-compose.yml` (MySQL 8.4 + Kafka KRaft single node), `microservices/db/init.sql` | `docker compose up -d` in `microservices/` |

## Notes

- Default MySQL credentials are `root`/`root` for the local lab only; override with
  `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` environment variables.
- Every service also runs without MySQL/Kafka for a quick demo:
  `mvn spring-boot:run -Dspring-boot.run.profiles=local` (H2 in-memory). Kafka
  publishing/consuming simply logs/retries when no broker is present; startup is
  not blocked.
- `.gitignore` entries for `target/` etc. are handled at the repository root.
