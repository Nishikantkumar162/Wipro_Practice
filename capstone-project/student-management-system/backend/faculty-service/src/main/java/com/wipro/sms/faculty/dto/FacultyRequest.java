package com.wipro.sms.faculty.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record FacultyRequest(
    @NotBlank(message = "must not be blank") String name,
    @NotBlank @Email(message = "must be a valid email") String email,
    @NotBlank(message = "must not be blank") String department,
    @NotBlank(message = "must not be blank") String designation,
    @NotBlank(message = "must not be blank") String subject
) {}
