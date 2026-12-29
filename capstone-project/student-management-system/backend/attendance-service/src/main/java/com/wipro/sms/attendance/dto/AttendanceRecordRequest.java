package com.wipro.sms.attendance.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record AttendanceRecordRequest(
    @NotNull Long studentId,
    @NotNull Long courseId,
    @NotNull LocalDate date,
    @NotBlank @Pattern(regexp = "PRESENT|ABSENT", message = "must be PRESENT or ABSENT") String status
) {}
