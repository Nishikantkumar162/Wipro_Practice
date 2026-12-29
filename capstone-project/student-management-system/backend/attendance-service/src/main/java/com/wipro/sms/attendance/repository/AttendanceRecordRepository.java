package com.wipro.sms.attendance.repository;

import com.wipro.sms.attendance.model.AttendanceRecord;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AttendanceRecordRepository extends JpaRepository<AttendanceRecord, Long> {
    List<AttendanceRecord> findByStudentId(Long studentId);
    List<AttendanceRecord> findByCourseId(Long courseId);
    List<AttendanceRecord> findByStudentIdAndCourseId(Long studentId, Long courseId);
    boolean existsByStudentIdAndCourseIdAndDate(Long studentId, Long courseId, java.time.LocalDate date);
}
