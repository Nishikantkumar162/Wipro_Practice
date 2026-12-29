package com.wipro.sms.attendance.dto;

import java.util.List;

public record AttendanceSummary(
    Long studentId,
    long totalClasses,
    long presentCount,
    double percentage,
    List<CourseAttendance> perCourse
) {
    public record CourseAttendance(Long courseId, long totalClasses, long presentCount, double percentage) {}
}
