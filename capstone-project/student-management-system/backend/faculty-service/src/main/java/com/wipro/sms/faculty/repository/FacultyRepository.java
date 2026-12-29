package com.wipro.sms.faculty.repository;

import com.wipro.sms.faculty.model.Faculty;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FacultyRepository extends JpaRepository<Faculty, Long> {
    boolean existsByEmail(String email);
}
