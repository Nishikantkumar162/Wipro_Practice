package com.wipro.studentmanagement.repository;
import com.wipro.studentmanagement.entity.Department;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
public interface DepartmentRepository extends JpaRepository<Department,Long> {
 Optional<Department> findByNameIgnoreCase(String name);
 boolean existsByNameIgnoreCase(String name);
}
