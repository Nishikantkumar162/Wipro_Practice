package com.wipro.sms.result.service;

import com.wipro.sms.result.dto.ResultRequest;
import com.wipro.sms.result.dto.ResultResponse;
import com.wipro.sms.result.dto.StudentReport;
import com.wipro.sms.result.exception.DuplicateResourceException;
import com.wipro.sms.result.exception.ResourceNotFoundException;
import com.wipro.sms.result.model.Result;
import com.wipro.sms.result.repository.ResultRepository;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ResultService {

    private final ResultRepository repository;

    public ResultService(ResultRepository repository) {
        this.repository = repository;
    }

    private void apply(Result e, ResultRequest req) {
        e.setStudentId(req.studentId());
        e.setCourseId(req.courseId());
        e.setSemester(req.semester());
        e.setInternalMarks(req.internalMarks());
        e.setExternalMarks(req.externalMarks());
    }

    public ResultResponse create(ResultRequest req) {
        Long idOrNull = null;

        Result e = new Result();
        apply(e, req);
        e.setTotalMarks(e.getInternalMarks() + e.getExternalMarks());
        e.setGrade(computeGrade(e.getTotalMarks()));
        Result saved = repository.save(e);

        return ResultResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public Page<ResultResponse> list(Pageable pageable) {
        return repository.findAll(pageable).map(ResultResponse::from);
    }

    @Transactional(readOnly = true)
    public ResultResponse getById(Long id) {
        return ResultResponse.from(find(id));
    }

    public Result find(Long id) {
        return repository
            .findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Result not found with id " + id));
    }

    public ResultResponse update(Long id, ResultRequest req) {
        Long idOrNull = id;

        Result e = find(id);
        apply(e, req);
        e.setTotalMarks(e.getInternalMarks() + e.getExternalMarks());
        e.setGrade(computeGrade(e.getTotalMarks()));
        return ResultResponse.from(repository.save(e));
    }

    public void delete(Long id) {
        repository.delete(find(id));
    }

    /** Grade bands on total marks out of 100. */
    public static String computeGrade(double total) {
        if (total >= 90) return "A+";
        if (total >= 80) return "A";
        if (total >= 70) return "B";
        if (total >= 60) return "C";
        if (total >= 50) return "D";
        if (total >= 40) return "E";
        return "F";
    }

    @Transactional(readOnly = true)
    public List<ResultResponse> byStudent(Long studentId) {
        return repository.findByStudentId(studentId).stream().map(ResultResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public StudentReport report(Long studentId) {
        List<Result> results = repository.findByStudentId(studentId);
        double average = results.stream().mapToInt(Result::getTotalMarks).average().orElse(0.0);
        average = Math.round(average * 100.0) / 100.0;
        return new StudentReport(
            studentId,
            results.stream().map(ResultResponse::from).toList(),
            average,
            results.isEmpty() ? "N/A" : computeGrade(average)
        );
    }
}
