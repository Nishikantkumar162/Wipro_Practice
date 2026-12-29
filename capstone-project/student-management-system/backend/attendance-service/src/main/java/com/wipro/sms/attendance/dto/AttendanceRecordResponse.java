package com.wipro.sms.attendance.dto;

import com.wipro.sms.attendance.model.AttendanceRecord;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record AttendanceRecordResponse(Long id, Long studentId, Long courseId, LocalDate date, String status) {
    public static AttendanceRecordResponse from(AttendanceRecord e) {
        return new AttendanceRecordResponse(e.getId(), e.getStudentId(), e.getCourseId(), e.getDate(), e.getStatus());
    }
}
