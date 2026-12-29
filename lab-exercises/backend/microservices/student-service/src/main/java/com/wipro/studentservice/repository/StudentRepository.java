package com.wipro.studentservice.repository;
import com.wipro.studentservice.entity.Student;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface StudentRepository extends JpaRepository<Student,Long> {
 List<Student> findByDepartmentIgnoreCase(String department);
 Optional<Student> findByEmailIgnoreCase(String email);
}
