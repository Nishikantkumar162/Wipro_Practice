package com.wipro.studentmanagement.repository;
import com.wipro.studentmanagement.entity.Course;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CourseRepository extends JpaRepository<Course,Long> {
 Optional<Course> findByCourseCodeIgnoreCase(String courseCode);
 boolean existsByCourseCodeIgnoreCase(String courseCode);
}
