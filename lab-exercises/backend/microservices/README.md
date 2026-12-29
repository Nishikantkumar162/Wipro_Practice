# Microservices Lab — Student / Course / Marks

Five independent Spring Boot 3.3.5 apps (Java 21, Spring Cloud 2023.0.3):

| Service | Port | Role | Database schema |
|---|---|---|---|
| `eureka-server` | 8761 | Service registry (`@EnableEurekaServer`) | — |
| `api-gateway` | 8080 | Spring Cloud Gateway, `lb://` routes | — |
| `student-service` | 8081 | Student CRUD, OpenFeign client, Resilience4J circuit breaker, Kafka producer | `student_service_db` |
| `course-service` | 8082 | Course CRUD | `course_service_db` |
| `marks-service` | 8083 | Marks CRUD, Kafka consumer | `marks_service_db` |

Each business service follows the same layering: `controller -> service ->
repository -> entity`, DTO records with Bean Validation, a `@ControllerAdvice`
structured error body, Eureka client registration, Actuator health, and
springdoc OpenAPI (`/swagger-ui.html` on each service port).

## 1. Start infrastructure (MySQL + Kafka)

```bash
cd lab-exercises/backend/microservices
docker compose up -d          # MySQL 8.4 on 3306, Kafka (KRaft) on 9092
docker compose ps             # wait until mysql is healthy
```

`db/init.sql` creates `student_service_db`, `course_service_db`,
`marks_service_db` (and `studentdb` for the monolith). Root password is `root`
(local lab only; override per service with `DB_URL` / `DB_USERNAME` / `DB_PASSWORD`).

> No Docker? Every business service can run on in-memory H2 instead:
> `mvn spring-boot:run -Dspring-boot.run.profiles=local`.
> Kafka is optional too — publishing logs a warning and the consumer retries in
> the background when no broker is reachable; nothing blocks startup.

## 2. Run order

Start in this order, each in its own terminal (from `microservices/`):

```bash
# 1. Service registry first, so services can register as they boot
cd eureka-server   && mvn spring-boot:run     # http://localhost:8761
# 2. Business services (any order among themselves)
cd ../course-service  && mvn spring-boot:run  # 8082
cd ../student-service && mvn spring-boot:run  # 8081
cd ../marks-service   && mvn spring-boot:run  # 8083
# 3. Gateway last
cd ../api-gateway  && mvn spring-boot:run     # 8080
```

Check `http://localhost:8761` — `STUDENT-SERVICE`, `COURSE-SERVICE`,
`MARKS-SERVICE` and `API-GATEWAY` should appear under *Instances currently
registered with Eureka* (give it ~30 seconds after each service starts).

## 3. Try it — direct vs gateway

Direct access talks to one service on its own port; gateway access goes through
port 8080 and is routed by path prefix using Eureka + client-side load balancing
(`lb://STUDENT-SERVICE` etc. in `api-gateway/src/main/resources/application.properties`).
The responses are identical — that is the point of the gateway: clients need
only one address.

```bash
# Create a course (direct)
curl -X POST localhost:8082/api/courses -H 'Content-Type: application/json' \
  -d '{"courseCode":"CS101","courseName":"Data Structures","credits":4,"department":"CSE"}'

# Create a student enrolled in course 1 (via gateway) — also publishes a Kafka event
curl -X POST localhost:8080/api/students -H 'Content-Type: application/json' \
  -d '{"studentName":"Asha Rao","department":"CSE","email":"asha@example.com","marks":88,"courseId":1}'

# List students: direct vs gateway (same result)
curl localhost:8081/api/students
curl localhost:8080/api/students

# Student + course, fetched from course-service through OpenFeign
curl localhost:8080/api/students/1/with-course
# {"student":{...},"course":{"id":1,"courseCode":"CS101",...},"courseStatus":"COURSE_SERVICE_OK"}

# Marks CRUD via gateway, plus marks for one student
curl -X POST localhost:8080/api/marks -H 'Content-Type: application/json' \
  -d '{"studentId":1,"subject":"Java","score":91}'
curl localhost:8080/api/marks/student/1
curl localhost:8080/api/marks

# Update / delete (same pattern for courses and marks)
curl -X PUT localhost:8080/api/students/1 -H 'Content-Type: application/json' \
  -d '{"studentName":"Asha Rao","department":"CSE","email":"asha@example.com","marks":92,"courseId":1}'
curl -X DELETE localhost:8080/api/students/1
```

In Postman, import the same requests: method + URL above, header
`Content-Type: application/json`, raw JSON body. Expected status codes:
`201` create, `200` read/update, `204` delete, `400` validation failure
(with `validationErrors`), `404` unknown id.

## 4. Circuit breaker demo (Resilience4J)

`student-service` guards its Feign call to course-service with
`@CircuitBreaker(name="courseService", fallbackMethod="courseFallback")`
(`student-service/src/main/java/com/wipro/studentservice/service/StudentService.java`).
Configuration (`student-service/src/main/resources/application.properties`):
failure-rate threshold **50%**, count-based sliding window **5**,
minimum **5** calls before the rate is evaluated, **10s** wait in OPEN state,
**3** permitted probe calls in HALF_OPEN, automatic OPEN → HALF_OPEN transition.

Simulate the failure:

```bash
# 1. Confirm the happy path
curl localhost:8080/api/students/1/with-course        # courseStatus = COURSE_SERVICE_OK

# 2. Stop course-service (Ctrl+C in its terminal)

# 3. Call repeatedly (at least 5 times). Each call fails fast-ish (2s connect
#    timeout) and returns the fallback instead of an error:
for i in 1 2 3 4 5 6; do curl -s localhost:8081/api/students/1/with-course; echo; done
# {"student":{...},"course":null,"courseStatus":"COURSE_SERVICE_UNAVAILABLE_FALLBACK"}

# 4. Inspect breaker state and events
curl localhost:8081/actuator/circuitbreakers
curl localhost:8081/actuator/circuitbreakerevents
```

What you should observe:

- **CLOSED** (normal): calls pass through to course-service; failures are counted.
- **OPEN**: once ≥5 calls are recorded and ≥50% failed, the breaker opens.
  Further calls do not even attempt the network — the fallback answers
  immediately (noticeably faster than the timeout-bound failures).
  `actuator/circuitbreakers` shows `"state":"OPEN"`.
- **HALF_OPEN**: after the 10s wait, the breaker lets up to 3 probe calls
  through. If course-service is still down they fail and it re-opens; restart
  course-service, wait ~10s, call again — probes succeed, state returns to
  **CLOSED**, and `courseStatus` is `COURSE_SERVICE_OK` again.

The fallback deliberately returns the student data with `course: null` and an
explicit status string, so the API degrades gracefully instead of returning 500.

## 5. Kafka workflow

```
POST /api/students ──► student-service ──publish──► topic "student-events"
                                                        │ consume
GET  /api/marks/events ◄── marks-service ◄──────────────┘
                              (logs + stores in received_student_events)
```

1. With Kafka up (`docker compose up -d`), create a student (step 3 above).
   `StudentEventProducer` publishes
   `STUDENT_REGISTERED studentId=1 name=Asha Rao department=CSE email=asha@example.com`
   to topic `student-events`, keyed by student id. The send is asynchronous;
   success/failure is only logged (`Published to student-events offset=...`).
2. `marks-service`'s `StudentEventConsumer` (`@KafkaListener`, group
   `marks-service-group`, `auto-offset-reset=earliest`) logs
   `Received student event from Kafka: ...` and persists the payload.
3. Verify:

```bash
curl localhost:8080/api/marks/events
# [{"id":1,"payload":"STUDENT_REGISTERED studentId=1 ...","receivedAt":"..."}]
```

Because the offset reset is `earliest`, events published before marks-service
first starts are still consumed when it comes up. If Kafka is down entirely,
student creation still succeeds (publish failure is logged, with short
producer timeouts: `max.block.ms=3000`, `delivery.timeout.ms=5000`) and
marks-service still serves its REST API while its listener retries.

## 6. Configuration reference

| Property | Where | Meaning |
|---|---|---|
| `eureka.client.service-url.defaultZone` | every client service | Registry address (override with `EUREKA_URL`) |
| `spring.cloud.gateway.routes[*]` | api-gateway | `Path=/api/students/**` → `lb://STUDENT-SERVICE`, etc. |
| `spring.kafka.bootstrap-servers` | student/marks | Broker address (override with `KAFKA_BOOTSTRAP_SERVERS`) |
| `app.kafka.student-events-topic` | student/marks | Topic name, default `student-events` |
| `resilience4j.circuitbreaker.instances.courseService.*` | student-service | Breaker thresholds (see §4) |
| `spring.cloud.openfeign.client.config.default.*-timeout` | student-service | Feign connect/read timeouts (2s/3s) |
| `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` | business services | MySQL connection overrides |
| profile `local` | business services | H2 in-memory instead of MySQL |

## Troubleshooting

- **Gateway returns 503**: the target service is not (yet) in Eureka — check
  `http://localhost:8761` and the service's own `/actuator/health`.
- **`with-course` always falls back**: course-service is down, or the student's
  `courseId` does not exist there (Feign 404 also counts as a failure). Create
  the course first and use its real id.
- **No events in `/api/marks/events`**: Kafka not running, or the student was
  created before the topic existed and marks-service had already committed
  offsets — check both services' logs for the publish/consume lines above.
- **Port already in use**: another instance is running; stop it or override
  with `--server.port=...` (note: Eureka/gateway routing assumes the ports above).
