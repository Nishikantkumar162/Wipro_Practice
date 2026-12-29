package com.wipro.sms.student.dto;

import com.wipro.sms.student.model.Student;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record StudentResponse(
    Long id,
    String rollNumber,
    String name,
    String email,
    String department,
    Integer semester,
    String phone,
    String address
) {
    public static StudentResponse from(Student e) {
        return new StudentResponse(
            e.getId(),
            e.getRollNumber(),
            e.getName(),
            e.getEmail(),
            e.getDepartment(),
            e.getSemester(),
            e.getPhone(),
            e.getAddress()
        );
    }
}
