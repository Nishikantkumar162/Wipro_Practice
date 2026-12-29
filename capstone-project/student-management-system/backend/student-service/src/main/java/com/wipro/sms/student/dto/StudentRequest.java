package com.wipro.sms.student.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record StudentRequest(
    @NotBlank(message = "must not be blank") String rollNumber,
    @NotBlank(message = "must not be blank") String name,
    @NotBlank @Email(message = "must be a valid email") String email,
    @NotBlank(message = "must not be blank") String department,
    @NotNull @Min(1) @Max(8) Integer semester,
    @Pattern(regexp = "^[0-9+ -]{{7,15}}$", message = "must be a valid phone number") String phone,
    String address
) {}
