package com.wipro.sms.attendance.service;

import com.wipro.sms.attendance.dto.AttendanceRecordRequest;
import com.wipro.sms.attendance.dto.AttendanceRecordResponse;
import com.wipro.sms.attendance.dto.AttendanceSummary;
import com.wipro.sms.attendance.exception.DuplicateResourceException;
import com.wipro.sms.attendance.exception.ResourceNotFoundException;
import com.wipro.sms.attendance.model.AttendanceRecord;
import com.wipro.sms.attendance.repository.AttendanceRecordRepository;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AttendanceRecordService {

    private final AttendanceRecordRepository repository;

    public AttendanceRecordService(AttendanceRecordRepository repository) {
        this.repository = repository;
    }

    private void apply(AttendanceRecord e, AttendanceRecordRequest req) {
        e.setStudentId(req.studentId());
        e.setCourseId(req.courseId());
        e.setDate(req.date());
        e.setStatus(req.status());
    }

    public AttendanceRecordResponse create(AttendanceRecordRequest req) {
        Long idOrNull = null;
        if (
            idOrNull == null &&
            repository.existsByStudentIdAndCourseIdAndDate(req.studentId(), req.courseId(), req.date())
        ) throw new DuplicateResourceException("Attendance already marked for this student, course and date");
        AttendanceRecord e = new AttendanceRecord();
        apply(e, req);

        AttendanceRecord saved = repository.save(e);

        return AttendanceRecordResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public Page<AttendanceRecordResponse> list(Pageable pageable) {
        return repository.findAll(pageable).map(AttendanceRecordResponse::from);
    }

    @Transactional(readOnly = true)
    public AttendanceRecordResponse getById(Long id) {
        return AttendanceRecordResponse.from(find(id));
    }

    public AttendanceRecord find(Long id) {
        return repository
            .findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("AttendanceRecord not found with id " + id));
    }

    public AttendanceRecordResponse update(Long id, AttendanceRecordRequest req) {
        Long idOrNull = id;
        if (
            idOrNull == null &&
            repository.existsByStudentIdAndCourseIdAndDate(req.studentId(), req.courseId(), req.date())
        ) throw new DuplicateResourceException("Attendance already marked for this student, course and date");
        AttendanceRecord e = find(id);
        apply(e, req);

        return AttendanceRecordResponse.from(repository.save(e));
    }

    public void delete(Long id) {
        repository.delete(find(id));
    }

    @Transactional(readOnly = true)
    public List<AttendanceRecordResponse> byStudent(Long studentId) {
        return repository.findByStudentId(studentId).stream().map(AttendanceRecordResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public List<AttendanceRecordResponse> byCourse(Long courseId) {
        return repository.findByCourseId(courseId).stream().map(AttendanceRecordResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public AttendanceSummary summary(Long studentId) {
        List<AttendanceRecord> records = repository.findByStudentId(studentId);
        long total = records.size();
        long present = records
            .stream()
            .filter(r -> "PRESENT".equals(r.getStatus()))
            .count();
        var perCourse = records
            .stream()
            .collect(Collectors.groupingBy(AttendanceRecord::getCourseId))
            .entrySet()
            .stream()
            .map(entry -> {
                long t = entry.getValue().size();
                long p = entry
                    .getValue()
                    .stream()
                    .filter(r -> "PRESENT".equals(r.getStatus()))
                    .count();
                return new AttendanceSummary.CourseAttendance(entry.getKey(), t, p, percentage(p, t));
            })
            .toList();
        return new AttendanceSummary(studentId, total, present, percentage(present, total), perCourse);
    }

    private double percentage(long present, long total) {
        return total == 0 ? 0.0 : Math.round((present * 10000.0) / total) / 100.0;
    }
}
