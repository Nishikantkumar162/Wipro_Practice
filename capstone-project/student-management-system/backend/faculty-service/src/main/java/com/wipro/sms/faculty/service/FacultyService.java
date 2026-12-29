package com.wipro.sms.faculty.service;

import com.wipro.sms.faculty.dto.FacultyRequest;
import com.wipro.sms.faculty.dto.FacultyResponse;
import com.wipro.sms.faculty.exception.DuplicateResourceException;
import com.wipro.sms.faculty.exception.ResourceNotFoundException;
import com.wipro.sms.faculty.model.Faculty;
import com.wipro.sms.faculty.repository.FacultyRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class FacultyService {

    private final FacultyRepository repository;

    public FacultyService(FacultyRepository repository) {
        this.repository = repository;
    }

    private void apply(Faculty e, FacultyRequest req) {
        e.setName(req.name());
        e.setEmail(req.email());
        e.setDepartment(req.department());
        e.setDesignation(req.designation());
        e.setSubject(req.subject());
    }

    public FacultyResponse create(FacultyRequest req) {
        Long idOrNull = null;
        if (idOrNull == null && repository.existsByEmail(req.email())) throw new DuplicateResourceException(
            "Email already exists: " + req.email()
        );
        Faculty e = new Faculty();
        apply(e, req);

        Faculty saved = repository.save(e);

        return FacultyResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public Page<FacultyResponse> list(Pageable pageable) {
        return repository.findAll(pageable).map(FacultyResponse::from);
    }

    @Transactional(readOnly = true)
    public FacultyResponse getById(Long id) {
        return FacultyResponse.from(find(id));
    }

    public Faculty find(Long id) {
        return repository
            .findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Faculty not found with id " + id));
    }

    public FacultyResponse update(Long id, FacultyRequest req) {
        Long idOrNull = id;
        if (idOrNull == null && repository.existsByEmail(req.email())) throw new DuplicateResourceException(
            "Email already exists: " + req.email()
        );
        Faculty e = find(id);
        apply(e, req);

        return FacultyResponse.from(repository.save(e));
    }

    public void delete(Long id) {
        repository.delete(find(id));
    }
}
