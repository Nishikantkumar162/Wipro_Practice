package com.wipro.sms.course.dto;

import com.wipro.sms.course.model.Course;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record CourseResponse(
    Long id,
    String code,
    String title,
    String department,
    Integer credits,
    Integer semester,
    Long facultyId
) {
    public static CourseResponse from(Course e) {
        return new CourseResponse(
            e.getId(),
            e.getCode(),
            e.getTitle(),
            e.getDepartment(),
            e.getCredits(),
            e.getSemester(),
            e.getFacultyId()
        );
    }
}
