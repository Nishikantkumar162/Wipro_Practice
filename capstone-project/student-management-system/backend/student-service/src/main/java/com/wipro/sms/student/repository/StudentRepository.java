package com.wipro.sms.student.repository;

import com.wipro.sms.student.model.Student;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
    boolean existsByRollNumber(String rollNumber);
    boolean existsByEmail(String email);
    Page<Student> findByDepartmentContainingIgnoreCaseAndNameContainingIgnoreCase(
        String department,
        String name,
        Pageable pageable
    );
}
