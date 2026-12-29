package com.wipro.sms.student.dto;

import java.time.LocalDate;

public record EnrollmentDto(Long id, Long studentId, Long courseId, LocalDate enrolledOn, String status) {}
