package com.wipro.studentservice.client;
import com.wipro.studentservice.dto.StudentDto.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
/** Declarative HTTP client; Eureka + load balancer resolve "course-service". */
@FeignClient(name="course-service")
public interface CourseClient {
 @GetMapping("/api/courses/{id}")
 CourseDto getCourseById(@PathVariable("id") Long id);
}
