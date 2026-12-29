package com.wipro.sms.course.service;

import com.wipro.sms.course.dto.CourseRequest;
import com.wipro.sms.course.dto.CourseResponse;
import com.wipro.sms.course.exception.DuplicateResourceException;
import com.wipro.sms.course.exception.ResourceNotFoundException;
import com.wipro.sms.course.model.Course;
import com.wipro.sms.course.repository.CourseRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CourseService {

    private final CourseRepository repository;

    public CourseService(CourseRepository repository) {
        this.repository = repository;
    }

    private void apply(Course e, CourseRequest req) {
        e.setCode(req.code());
        e.setTitle(req.title());
        e.setDepartment(req.department());
        e.setCredits(req.credits());
        e.setSemester(req.semester());
        e.setFacultyId(req.facultyId());
    }

    public CourseResponse create(CourseRequest req) {
        Long idOrNull = null;
        if (idOrNull == null && repository.existsByCode(req.code())) throw new DuplicateResourceException(
            "Course code already exists: " + req.code()
        );
        Course e = new Course();
        apply(e, req);

        Course saved = repository.save(e);

        return CourseResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public Page<CourseResponse> list(Pageable pageable) {
        return repository.findAll(pageable).map(CourseResponse::from);
    }

    @Transactional(readOnly = true)
    public CourseResponse getById(Long id) {
        return CourseResponse.from(find(id));
    }

    public Course find(Long id) {
        return repository
            .findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found with id " + id));
    }

    public CourseResponse update(Long id, CourseRequest req) {
        Long idOrNull = id;
        if (idOrNull == null && repository.existsByCode(req.code())) throw new DuplicateResourceException(
            "Course code already exists: " + req.code()
        );
        Course e = find(id);
        apply(e, req);

        return CourseResponse.from(repository.save(e));
    }

    public void delete(Long id) {
        repository.delete(find(id));
    }
}
