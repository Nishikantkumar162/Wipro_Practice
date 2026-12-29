package com.wipro.sms.faculty.dto;

import com.wipro.sms.faculty.model.Faculty;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record FacultyResponse(
    Long id,
    String name,
    String email,
    String department,
    String designation,
    String subject
) {
    public static FacultyResponse from(Faculty e) {
        return new FacultyResponse(
            e.getId(),
            e.getName(),
            e.getEmail(),
            e.getDepartment(),
            e.getDesignation(),
            e.getSubject()
        );
    }
}
