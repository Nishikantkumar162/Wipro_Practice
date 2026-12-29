package com.wipro.sms.course.service;

import com.wipro.sms.course.dto.EnrollmentDtos.*;
import com.wipro.sms.course.exception.DuplicateResourceException;
import com.wipro.sms.course.exception.ResourceNotFoundException;
import com.wipro.sms.course.model.Enrollment;
import com.wipro.sms.course.repository.CourseRepository;
import com.wipro.sms.course.repository.EnrollmentRepository;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class EnrollmentService {

    private final EnrollmentRepository repository;
    private final CourseRepository courseRepository;

    public EnrollmentService(EnrollmentRepository repository, CourseRepository courseRepository) {
        this.repository = repository;
        this.courseRepository = courseRepository;
    }

    public EnrollmentResponse enroll(EnrollmentRequest req) {
        if (!courseRepository.existsById(req.courseId())) throw new ResourceNotFoundException(
            "Course not found with id " + req.courseId()
        );
        var existing = repository.findByStudentIdAndCourseId(req.studentId(), req.courseId());
        if (existing.isPresent()) {
            Enrollment e = existing.get();
            if ("ENROLLED".equals(e.getStatus())) throw new DuplicateResourceException(
                "Student " + req.studentId() + " is already enrolled in course " + req.courseId()
            );
            e.setStatus("ENROLLED");
            e.setEnrolledOn(LocalDate.now());
            return EnrollmentResponse.from(repository.save(e));
        }
        Enrollment e = new Enrollment();
        e.setStudentId(req.studentId());
        e.setCourseId(req.courseId());
        e.setEnrolledOn(LocalDate.now());
        e.setStatus("ENROLLED");
        return EnrollmentResponse.from(repository.save(e));
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> listAll() {
        return repository.findAll().stream().map(EnrollmentResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> byStudent(Long studentId) {
        return repository.findByStudentId(studentId).stream().map(EnrollmentResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> byCourse(Long courseId) {
        return repository.findByCourseId(courseId).stream().map(EnrollmentResponse::from).toList();
    }

    public EnrollmentResponse drop(Long id) {
        Enrollment e = repository
            .findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found with id " + id));
        e.setStatus("DROPPED");
        return EnrollmentResponse.from(repository.save(e));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) throw new ResourceNotFoundException("Enrollment not found with id " + id);
        repository.deleteById(id);
    }
}
