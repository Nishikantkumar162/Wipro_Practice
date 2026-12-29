package com.wipro.sms.course.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record CourseRequest(
    @NotBlank(message = "must not be blank") String code,
    @NotBlank(message = "must not be blank") String title,
    @NotBlank(message = "must not be blank") String department,
    @NotNull @Min(1) @Max(10) Integer credits,
    @NotNull @Min(1) @Max(8) Integer semester,
    Long facultyId
) {}
