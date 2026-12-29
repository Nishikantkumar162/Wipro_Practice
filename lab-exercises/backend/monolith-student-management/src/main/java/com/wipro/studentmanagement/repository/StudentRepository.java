package com.wipro.studentmanagement.repository;
import com.wipro.studentmanagement.entity.Student;
import java.util.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
public interface StudentRepository extends JpaRepository<Student,Long> {
 // Custom query method (JPQL because department is a Department entity)
 @Query("SELECT s FROM Student s WHERE LOWER(s.department.name)=LOWER(:department)")
 List<Student> findByDepartment(@Param("department") String department);
 List<Student> findByStudentNameContainingIgnoreCase(String studentName);
 @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%',:studentName,'%'))")
 List<Student> findByStudentName(@Param("studentName") String studentName);
 List<Student> findByMarksGreaterThan(int marks);
 Optional<Student> findByEmailIgnoreCase(String email);
 boolean existsByEmailIgnoreCase(String email);
 @Query("SELECT s FROM Student s WHERE LOWER(s.department.name)=LOWER(:department)")
 Page<Student> findPageByDepartment(@Param("department") String department,Pageable pageable);
 @Query("SELECT s FROM Student s WHERE s.marks >= :minMarks ORDER BY s.marks DESC")
 List<Student> findTopScorers(@Param("minMarks") int minMarks);
 @Query("SELECT AVG(s.marks) FROM Student s WHERE LOWER(s.department.name)=LOWER(:department)")
 Double findAverageMarksByDepartment(@Param("department") String department);
}
