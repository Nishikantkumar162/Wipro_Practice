package com.wipro.sms.result.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record ResultRequest(
    @NotNull Long studentId,
    @NotNull Long courseId,
    @NotNull @Min(1) @Max(8) Integer semester,
    @NotNull
    @Min(value = 0, message = "internal marks must be between 0 and 40")
    @Max(value = 40, message = "internal marks must be between 0 and 40")
    Integer internalMarks,
    @NotNull
    @Min(value = 0, message = "external marks must be between 0 and 60")
    @Max(value = 60, message = "external marks must be between 0 and 60")
    Integer externalMarks
) {}
