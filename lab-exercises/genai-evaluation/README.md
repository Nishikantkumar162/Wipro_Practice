# GenAI Evaluation — Backend Exercises

Worked answers for the GenAI-assisted backend evaluation tasks. Each section
shows the AI-generated style output **and** how it was verified/corrected
against the code in this repository (`../backend/`), because the point of the
exercise is evaluating AI output, not just generating it.

---

## 1. Sample REST API test cases

Target API: the monolith student API (`../backend/monolith-student-management`,
base URL `http://localhost:8080`), which the microservices mirror under
`/api/students` etc. on the gateway.

| # | Test case | Request | Expected result |
|---|---|---|---|
| TC-01 | Create student (happy path) | `POST /students` `{"studentName":"Asha Rao","department":"CSE","email":"asha@example.com","marks":88,"address":{"street":"1 Main St","city":"Patna","state":"Bihar","postalCode":"800001"},"courseIds":[]}` | `201 Created`, body contains generated `studentId`, echoed fields, nested address |
| TC-02 | Create with empty name | `POST /students` with `"studentName":""` | `400`, `validationErrors.studentName` present |
| TC-03 | Create with invalid email | `POST /students` with `"email":"not-an-email"` | `400`, `validationErrors.email` present |
| TC-04 | Create with marks above range | `POST /students` with `"marks":140` | `400` (Bean Validation `@Max(100)` fires before the service) |
| TC-05 | Create duplicate email | Repeat TC-01 with the same email | `409 Conflict`, message names the duplicate email |
| TC-06 | Get existing student | `GET /students/{id}` from TC-01 | `200`, all fields match what was created |
| TC-07 | Get non-existent student | `GET /students/999999` | `404`, structured body `{timestamp,status,error,message,path,validationErrors}` |
| TC-08 | List all students | `GET /students` | `200`, JSON array (possibly empty), each item a student object |
| TC-09 | Update student | `PUT /students/{id}` with marks changed to 92 | `200`, returned `marks` = 92; subsequent GET confirms persistence |
| TC-10 | Update non-existent student | `PUT /students/999999` with a valid body | `404` |
| TC-11 | Delete student | `DELETE /students/{id}`, then `GET /students/{id}` | `204 No Content`, then `404` |
| TC-12 | Delete non-existent student | `DELETE /students/999999` | `404` (not 204 — the service checks existence first) |
| TC-13 | Search by department | `GET /students/search/by-department?department=CSE` | `200`, only CSE students; case-insensitive (`cse` also matches) |
| TC-14 | Search by name fragment | `GET /students/search/by-name?name=asha` | `200`, students whose name contains "asha" ignoring case |
| TC-15 | Marks greater than | `GET /students/search/marks-greater-than?marks=75` | `200`, every returned student has `marks > 75` (strictly greater) |
| TC-16 | Pagination + sorting by marks | `GET /students/paged/by-marks?page=0&size=5` | `200`, `content` length ≤ 5, marks in descending order, `totalElements`/`totalPages` present |
| TC-17 | Pagination by department | `GET /students/paged/by-department?department=CSE&page=0&size=10` | `200`, only CSE students, sorted by name ascending |
| TC-18 | Create course, enrol student | `POST /courses` then `POST /students` with `"courseIds":[<courseId>]` | `201` both times; student response lists the course id |
| TC-19 | Enrol in non-existent course | `POST /students` with `"courseIds":[999999]` | `404` with "Course not found" (no partial student saved — transaction rolls back) |
| TC-20 | Add marks + average | `POST /marks` twice for one student (80, 90), `GET /marks/student/{id}/average` | `201`, `201`, then `{"studentId":...,"averageScore":85.0}` |
| TC-21 | Malformed JSON | `POST /students` with body `{not json` | `400` (Spring's message-not-readable handling) |
| TC-22 | Wrong content type | `POST /students` with `Content-Type: text/plain` | `415 Unsupported Media Type` |

**Evaluation notes.** AI-generated test lists typically cover CRUD happy paths
but miss: duplicate-email conflict (TC-05), strict-vs-inclusive boundary in
"greater than" (TC-15), delete-of-missing returning 404 vs 204 (TC-12), and
transaction rollback on a bad nested reference (TC-19). Those four were added
after reading the service code, and TC-01/02/06/07/11/16 are automated in
`StudentControllerIntegrationTest` (MockMvc) so they run on every `mvn test`.

---

## 2. Common Spring Boot exception: explanation + debugging

### The exception

```
org.springframework.beans.factory.UnsatisfiedDependencyException:
Error creating bean with name 'studentController': Unsatisfied dependency
expressed through constructor parameter 0: Error creating bean with name
'studentService': Unsatisfied dependency expressed through constructor
parameter 0: Error creating bean with name 'studentRepository' ...
Caused by: org.springframework.beans.factory.BeanCreationException:
Error creating bean with name 'entityManagerFactory' ...
Caused by: com.mysql.cj.jdbc.exceptions.CommunicationsException:
Communications link failure — The last packet sent successfully to the
server was 0 milliseconds ago. The driver has not received any packets
from the server.
Caused by: java.net.ConnectException: Connection refused
```

### What it means

Spring Boot failed during **context startup**, before serving any request.
Read the chain bottom-up: the root cause is `Connection refused` — nothing is
listening on MySQL's port. Hibernate needs a connection to build the
`EntityManagerFactory`; without it `studentRepository` cannot be created, so
`studentService` and then `studentController` fail too. The long
`UnsatisfiedDependencyException` chain is a symptom, not the disease — a very
common trap when reading AI explanations that focus on the first line.

### Debugging steps

1. **Find the last `Caused by`** in the stack trace; ignore the bean chain above it.
2. **Check the database is running**: `docker compose ps` (in
   `../backend/microservices`) or `mysql -uroot -proot -e "SELECT 1"`.
   Connection refused = server down or wrong port; *Access denied* = server up,
   wrong credentials — different fixes.
3. **Check the effective config**: `spring.datasource.url/username/password`
   in `application.properties`, and whether `DB_URL`/`DB_USERNAME`/`DB_PASSWORD`
   environment variables are overriding them unexpectedly.
4. **Check the schema exists** (`studentdb` for the monolith) — although the
   JDBC URL here uses `createDatabaseIfNotExist=true`, a missing schema with a
   plain URL gives `Unknown database`, again a different root cause.
5. **Verify the driver** is on the classpath (`mysql-connector-j` runtime
   dependency in `pom.xml`); a missing driver shows
   `Cannot load driver class: com.mysql.cj.jdbc.Driver` instead.
6. **Bypass to isolate**: run with the H2 profile —
   `mvn spring-boot:run -Dspring-boot.run.profiles=local`. If the app starts,
   the code is fine and the problem is purely database connectivity/config.
7. Fix the root cause (start MySQL / correct credentials), restart, and confirm
   `Started StudentManagementApplication` plus a `200` from `GET /students`.

The same bottom-up reading applies to the other frequent startup failures:
`Port 8080 was already in use` (another instance running — stop it or change
`server.port`) and `Parameter 0 of constructor ... required a bean of type ...
that could not be found` (missing `@Service`/`@Repository` stereotype or the
class is outside the `@SpringBootApplication` component-scan package).

---

## 3. Sample SQL queries with correctness notes

Schema assumed (monolith): `students(student_id, student_name, department_id,
email, marks, address_id)`, `departments(id, name)`, `courses(id, course_code,
course_name, credits)`, `student_course(student_id, course_id)`,
`marks(id, student_id, subject, score)`. MySQL 8 syntax.

```sql
-- Q1. All students in the CSE department, highest marks first
SELECT s.student_id, s.student_name, s.email, s.marks
FROM students s
JOIN departments d ON d.id = s.department_id
WHERE d.name = 'CSE'
ORDER BY s.marks DESC;
```
✅ Correct. Note the join is required because department is normalised into
its own table — AI answers often wrongly write `WHERE s.department = 'CSE'`
against this schema. (In the microservices' `student_service_db`, department
*is* a plain column, so the simple form is right there — schema first, query second.)

```sql
-- Q2. Students scoring above the overall average
SELECT student_name, marks
FROM students
WHERE marks > (SELECT AVG(marks) FROM students);
```
✅ Correct. `AVG` returns a decimal in MySQL, so no integer-truncation issue.
Edge case: on an empty table the subquery returns `NULL`, the comparison is
never true, and the result is correctly empty.

```sql
-- Q3. Average marks per department, only departments averaging above 70
SELECT d.name AS department, COUNT(*) AS student_count, AVG(s.marks) AS avg_marks
FROM students s
JOIN departments d ON d.id = s.department_id
GROUP BY d.name
HAVING AVG(s.marks) > 70
ORDER BY avg_marks DESC;
```
✅ Correct — the filter on an aggregate belongs in `HAVING`, not `WHERE`
(`WHERE AVG(...)` is the classic AI/SQL-beginner error and MySQL rejects it).
`COUNT(*)` counts students per department because of the inner join;
departments with zero students are excluded, which is intended here. Use
`LEFT JOIN` from `departments` if empty departments must appear (then
`COUNT(s.student_id)`, not `COUNT(*)`, to avoid counting the null row as 1).

```sql
-- Q4. Top 5 students overall
SELECT student_name, marks FROM students ORDER BY marks DESC LIMIT 5;
```
⚠️ Mostly correct, with a tie caveat: if several students share the 5th-place
marks, `LIMIT 5` arbitrarily drops some. For fair "top 5 scores" semantics use
`WHERE marks >= (SELECT MIN(marks) FROM (SELECT marks FROM students ORDER BY
marks DESC LIMIT 5) t)` or a window function (`RANK() OVER (ORDER BY marks DESC)`).

```sql
-- Q5. Students enrolled in course CS101, with their Java subject score if any
SELECT s.student_name, m.score AS java_score
FROM students s
JOIN student_course sc ON sc.student_id = s.student_id
JOIN courses c ON c.id = sc.course_id AND c.course_code = 'CS101'
LEFT JOIN marks m ON m.student_id = s.student_id AND m.subject = 'Java';
```
✅ Correct. The `LEFT JOIN` keeps enrolled students who have no Java marks row
yet (score shows `NULL`); an inner join would silently drop them. The subject
condition must stay in the `ON` clause — moving it to `WHERE` would turn the
left join back into an inner join.

```sql
-- Q6. Update marks safely (single student, by primary key)
UPDATE students SET marks = 92 WHERE student_id = 1;
-- Q7. Delete students who never enrolled in any course
DELETE s FROM students s
LEFT JOIN student_course sc ON sc.student_id = s.student_id
WHERE sc.course_id IS NULL;
```
✅ Both correct; Q6 targets the PK so it can touch at most one row (always
check with a matching `SELECT` first, and prefer running inside a transaction).
Q7 is MySQL's multi-table delete syntax — it is **not** portable to
PostgreSQL/standard SQL, a portability caveat AI answers rarely mention.

---

## 4. Code review of a service class

### Reviewed snippet (AI-generated style, as first drafted)

```java
@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public Student getStudent(Long id) {
        return studentRepository.findById(id).get();
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student updateStudent(Long id, Student updated) {
        Student existing = studentRepository.findById(id).get();
        existing.setStudentName(updated.getStudentName());
        existing.setMarks(updated.getMarks());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }
}
```

### Findings and improvements

| # | Issue | Why it matters | Fix applied in this repo |
|---|---|---|---|
| 1 | `findById(id).get()` | Throws `NoSuchElementException` → HTTP 500 with a meaningless message for a routine "not found" | `.orElseThrow(() -> new StudentNotFoundException("Student not found: " + id))`, mapped to 404 by `@ControllerAdvice` |
| 2 | Field injection (`@Autowired` on the field) | Hides dependencies, prevents `final`, makes unit testing need reflection/Spring | Constructor injection with `final` fields — enables the Mockito tests (`@Mock` + `@InjectMocks`) |
| 3 | Entity exposed directly as API input/output | Clients can set `studentId`/internal fields (mass assignment); entity changes break the API; lazy relations cause `LazyInitializationException`/infinite JSON recursion | DTO records (`StudentRequest`/`StudentResponse`) with Bean Validation at the boundary |
| 4 | No validation in the service | Marks of 140 or a duplicate email reach the database; failure surfaces as a raw constraint-violation 500 | `@Valid` + `@Min/@Max/@Email` on the DTO, plus service checks throwing `InvalidMarksException` (400) / `DuplicateStudentException` (409) |
| 5 | `deleteById` without existence check | Deleting a missing id silently "succeeds" (or throws depending on provider), so the API cannot return an honest 404 | `existsById` check first, then delete (see TC-12) |
| 6 | No transaction boundaries | Multi-step update (student + address + courses) can half-apply on failure | `@Transactional` on the service, `@Transactional(readOnly = true)` on reads |
| 7 | `getAllStudents()` unbounded | Returns the whole table; will not scale and gives clients no ordering guarantee | Kept for the lab's list endpoint, but paged/sorted endpoints (`/students/paged/by-name|by-marks|by-department`) are provided and preferred |
| 8 | Update copies only two fields | `email`, `department`, `address`, `courses` silently never update — a bug that passes casual testing | Update copies every field from the request DTO and re-resolves department/courses |

### Improved version (excerpt, as implemented)

```java
@Service
@Transactional
public class StudentService {
    private final StudentRepository students;
    private final DepartmentRepository departments;
    private final CourseRepository courses;

    public StudentService(StudentRepository students,
                          DepartmentRepository departments,
                          CourseRepository courses) {
        this.students = students;
        this.departments = departments;
        this.courses = courses;
    }

    public StudentResponse create(StudentRequest req) {
        validateMarks(req.marks());
        if (students.existsByEmailIgnoreCase(req.email()))
            throw new DuplicateStudentException(
                "Student already exists with email " + req.email());
        Student s = new Student(req.studentName().trim(),
                resolveDepartment(req.department()),
                req.email().trim(), req.marks());
        if (req.address() != null) s.setAddress(req.address().toEntity());
        s.setCourses(resolveCourses(req.courseIds()));
        return StudentResponse.from(students.save(s));
    }

    @Transactional(readOnly = true)
    public StudentResponse getById(Long id) {
        return StudentResponse.from(students.findById(id)
            .orElseThrow(() -> new StudentNotFoundException(
                "Student not found: " + id)));
    }
    // update/delete/search/pagination follow the same pattern
}
```

Full class: `../backend/monolith-student-management/src/main/java/com/wipro/studentmanagement/service/StudentService.java`.

---

## 5. Backend mini-project checklist

Checklist for a complete backend mini-project, mapped to the microservices in
`../backend/microservices/` (monolith equivalents noted where they differ).

- [x] **Project setup** — Maven, Java 21, Spring Boot 3.3.5 parent POM per
      service; Spring Cloud 2023.0.3 BOM imported for discovery/gateway/Feign.
- [x] **Layered architecture** — controller → service → repository → entity in
      every service; controllers contain no business logic or repository calls.
- [x] **Domain modelling** — entities with JPA mappings; monolith shows
      `@OneToOne` (Address), `@OneToMany` (Department→Students),
      `@ManyToMany` (Student↔Course); microservices use id references across
      service boundaries instead of cross-service foreign keys.
- [x] **Database per service** — `student_service_db`, `course_service_db`,
      `marks_service_db` (MySQL via `docker-compose.yml` + `db/init.sql`),
      H2 `local` profile for zero-setup runs, credentials overridable by
      environment variables.
- [x] **REST CRUD** — POST 201 / GET 200 / PUT 200 / DELETE 204 for students,
      courses and marks, identical directly and through the gateway.
- [x] **Input validation** — Bean Validation (`@NotBlank`, `@Email`,
      `@Min/@Max`) with `@Valid`; failures return 400 with per-field messages.
- [x] **Error handling** — custom exceptions + `@ControllerAdvice` structured
      error body (`timestamp/status/error/message/path/validationErrors`);
      correct 400/404/409 semantics instead of blanket 500s.
- [x] **Service discovery** — Eureka server on 8761; all services register;
      gateway and Feign resolve by service name, never hard-coded host/port.
- [x] **API gateway** — single entry point on 8080, path-based `lb://` routes
      for `/api/students/**`, `/api/courses/**`, `/api/marks/**`.
- [x] **Inter-service communication (sync)** — OpenFeign `CourseClient` in
      student-service; `GET /api/students/{id}/with-course` composes data
      from two services.
- [x] **Resilience** — Resilience4J circuit breaker (50% failure threshold,
      window 5, 10s open, 3 half-open probes) with a graceful fallback
      response and Actuator visibility (`/actuator/circuitbreakers`).
- [x] **Inter-service communication (async)** — Kafka topic `student-events`:
      student-service produces registration events, marks-service consumes,
      logs and persists them; `GET /api/marks/events` proves delivery.
      Broker absence degrades gracefully (async send, logged failures,
      background consumer retry) instead of blocking startup.
- [x] **API documentation** — springdoc OpenAPI + Swagger UI on every
      business service and the monolith.
- [x] **Pagination & sorting** — monolith `/students/paged/by-name|by-marks|by-department`
      with `PageRequest`/`Sort`; custom JPQL/derived repository queries
      (`findByDepartment`, `findByStudentName`, `findByMarksGreaterThan`).
- [x] **Testing** — JUnit 5 + Mockito service unit tests (`@Mock`,
      `@InjectMocks`, `when/thenReturn`, `verify`) and MockMvc integration
      tests on H2 in the monolith; test-case table in §1 above.
- [x] **Observability basics** — Actuator `health`/`info` (plus
      `circuitbreakers`, gateway routes) exposed on each service.
- [x] **Run documentation** — run order, curl/Postman examples, circuit-breaker
      failure simulation and Kafka walkthrough in
      `../backend/microservices/README.md`; exercise map in `../backend/README.md`.
- [ ] **Out of scope for this lab** (next steps): authentication/authorisation
      (Spring Security + JWT), centralised config server, distributed tracing,
      containerising the services themselves, CI pipeline.
