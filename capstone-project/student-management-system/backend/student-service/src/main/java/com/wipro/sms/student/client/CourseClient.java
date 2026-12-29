package com.wipro.sms.student.client;

import com.wipro.sms.student.dto.EnrollmentDto;
import java.util.List;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "course-service", configuration = FeignConfig.class)
public interface CourseClient {
    @GetMapping("/api/enrollments/student/{studentId}")
    List<EnrollmentDto> enrollmentsForStudent(@PathVariable("studentId") Long studentId);
}
