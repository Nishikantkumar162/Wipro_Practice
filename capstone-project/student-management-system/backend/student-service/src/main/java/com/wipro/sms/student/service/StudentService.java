package com.wipro.sms.student.service;

import com.wipro.sms.student.client.CourseClient;
import com.wipro.sms.student.dto.EnrollmentDto;
import com.wipro.sms.student.dto.StudentRequest;
import com.wipro.sms.student.dto.StudentResponse;
import com.wipro.sms.student.exception.DuplicateResourceException;
import com.wipro.sms.student.exception.ResourceNotFoundException;
import com.wipro.sms.student.model.Student;
import com.wipro.sms.student.repository.StudentRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class StudentService {

    private final StudentRepository repository;

    private static final Logger log = LoggerFactory.getLogger(StudentService.class);
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final CourseClient courseClient;

    public StudentService(
        StudentRepository repository,
        KafkaTemplate<String, String> kafkaTemplate,
        CourseClient courseClient
    ) {
        this.repository = repository;
        this.kafkaTemplate = kafkaTemplate;
        this.courseClient = courseClient;
    }

    private void apply(Student e, StudentRequest req) {
        e.setRollNumber(req.rollNumber());
        e.setName(req.name());
        e.setEmail(req.email());
        e.setDepartment(req.department());
        e.setSemester(req.semester());
        e.setPhone(req.phone());
        e.setAddress(req.address());
    }

    public StudentResponse create(StudentRequest req) {
        Long idOrNull = null;

        if (idOrNull == null && repository.existsByRollNumber(req.rollNumber())) throw new DuplicateResourceException(
            "Roll number already exists: " + req.rollNumber()
        );
        if (idOrNull == null && repository.existsByEmail(req.email())) throw new DuplicateResourceException(
            "Email already exists: " + req.email()
        );

        Student e = new Student();
        apply(e, req);

        Student saved = repository.save(e);
        publishStudentRegistered(saved);
        return StudentResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public Page<StudentResponse> list(Pageable pageable) {
        return repository.findAll(pageable).map(StudentResponse::from);
    }

    @Transactional(readOnly = true)
    public StudentResponse getById(Long id) {
        return StudentResponse.from(find(id));
    }

    public Student find(Long id) {
        return repository
            .findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    public StudentResponse update(Long id, StudentRequest req) {
        Long idOrNull = id;

        if (idOrNull == null && repository.existsByRollNumber(req.rollNumber())) throw new DuplicateResourceException(
            "Roll number already exists: " + req.rollNumber()
        );
        if (idOrNull == null && repository.existsByEmail(req.email())) throw new DuplicateResourceException(
            "Email already exists: " + req.email()
        );

        Student e = find(id);
        apply(e, req);

        return StudentResponse.from(repository.save(e));
    }

    public void delete(Long id) {
        repository.delete(find(id));
    }

    /** Fire-and-forget: a Kafka outage must never fail student creation. */
    private void publishStudentRegistered(Student s) {
        String payload =
            "{\"eventType\":\"StudentRegistered\",\"studentId\":" +
            s.getId() +
            ",\"rollNumber\":\"" +
            s.getRollNumber() +
            "\",\"name\":\"" +
            s.getName() +
            "\",\"email\":\"" +
            s.getEmail() +
            "\",\"department\":\"" +
            s.getDepartment() +
            "\"}";
        try {
            kafkaTemplate.send("student-events", String.valueOf(s.getId()), payload).whenComplete((result, ex) -> {
                if (ex != null) log.warn("Could not publish StudentRegistered event: {}", ex.getMessage());
                else log.info("Published StudentRegistered event for student {}", s.getId());
            });
        } catch (Exception ex) {
            log.warn("Kafka unavailable, skipping StudentRegistered event: {}", ex.getMessage());
        }
    }

    @Transactional(readOnly = true)
    public Page<StudentResponse> search(String department, String name, Pageable pageable) {
        return repository
            .findByDepartmentContainingIgnoreCaseAndNameContainingIgnoreCase(
                department == null ? "" : department,
                name == null ? "" : name,
                pageable
            )
            .map(StudentResponse::from);
    }

    /** Feign call to course-service, protected by a circuit breaker. */
    @CircuitBreaker(name = "courseService", fallbackMethod = "coursesFallback")
    public List<EnrollmentDto> getStudentCourses(Long studentId) {
        find(studentId);
        return courseClient.enrollmentsForStudent(studentId);
    }

    public List<EnrollmentDto> coursesFallback(Long studentId, Throwable throwable) {
        log.warn("course-service unavailable for student {}: {}", studentId, throwable.getMessage());
        return List.of();
    }
}
