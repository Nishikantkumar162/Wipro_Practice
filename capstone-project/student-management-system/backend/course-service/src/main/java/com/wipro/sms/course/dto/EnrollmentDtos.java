package com.wipro.sms.course.dto;

import com.wipro.sms.course.model.Enrollment;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public final class EnrollmentDtos {

    private EnrollmentDtos() {}

    public record EnrollmentRequest(@NotNull Long studentId, @NotNull Long courseId) {}

    public record EnrollmentResponse(Long id, Long studentId, Long courseId, LocalDate enrolledOn, String status) {
        public static EnrollmentResponse from(Enrollment e) {
            return new EnrollmentResponse(
                e.getId(),
                e.getStudentId(),
                e.getCourseId(),
                e.getEnrolledOn(),
                e.getStatus()
            );
        }
    }
}
