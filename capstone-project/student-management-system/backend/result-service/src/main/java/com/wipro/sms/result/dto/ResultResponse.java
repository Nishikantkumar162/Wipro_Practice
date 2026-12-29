package com.wipro.sms.result.dto;

import com.wipro.sms.result.model.Result;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record ResultResponse(
    Long id,
    Long studentId,
    Long courseId,
    Integer semester,
    Integer internalMarks,
    Integer externalMarks,
    Integer totalMarks,
    String grade
) {
    public static ResultResponse from(Result e) {
        return new ResultResponse(
            e.getId(),
            e.getStudentId(),
            e.getCourseId(),
            e.getSemester(),
            e.getInternalMarks(),
            e.getExternalMarks(),
            e.getTotalMarks(),
            e.getGrade()
        );
    }
}
