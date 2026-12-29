package com.wipro.courseservice.repository;
import com.wipro.courseservice.entity.Course;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CourseRepository extends JpaRepository<Course,Long> {
 List<Course> findByDepartmentIgnoreCase(String department);
 Optional<Course> findByCourseCodeIgnoreCase(String courseCode);
}
