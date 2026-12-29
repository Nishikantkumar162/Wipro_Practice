package com.wipro.sms.result.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import com.wipro.sms.result.dto.ResultRequest;
import com.wipro.sms.result.dto.ResultResponse;
import com.wipro.sms.result.dto.StudentReport;
import com.wipro.sms.result.model.Result;
import com.wipro.sms.result.repository.ResultRepository;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ResultServiceTest {

    @Mock
    ResultRepository repository;

    ResultService service;

    @BeforeEach
    void setUp() {
        service = new ResultService(repository);
    }

    @Test
    void gradeBands() {
        assertEquals("A+", ResultService.computeGrade(95));
        assertEquals("A", ResultService.computeGrade(85));
        assertEquals("B", ResultService.computeGrade(75));
        assertEquals("C", ResultService.computeGrade(65));
        assertEquals("D", ResultService.computeGrade(55));
        assertEquals("E", ResultService.computeGrade(45));
        assertEquals("F", ResultService.computeGrade(30));
    }

    @Test
    void createComputesTotalAndGradeOnServer() {
        when(repository.save(any(Result.class))).thenAnswer(inv -> inv.getArgument(0));
        ResultResponse res = service.create(new ResultRequest(1L, 2L, 5, 36, 54));
        assertEquals(90, res.totalMarks());
        assertEquals("A+", res.grade());
    }

    @Test
    void reportAveragesTotals() {
        Result r1 = new Result();
        r1.setStudentId(1L);
        r1.setCourseId(2L);
        r1.setSemester(5);
        r1.setInternalMarks(36);
        r1.setExternalMarks(54);
        r1.setTotalMarks(90);
        r1.setGrade("A+");
        Result r2 = new Result();
        r2.setStudentId(1L);
        r2.setCourseId(3L);
        r2.setSemester(5);
        r2.setInternalMarks(30);
        r2.setExternalMarks(40);
        r2.setTotalMarks(70);
        r2.setGrade("B");
        when(repository.findByStudentId(1L)).thenReturn(List.of(r1, r2));
        StudentReport report = service.report(1L);
        assertEquals(80.0, report.averageTotal());
        assertEquals("A", report.overallGrade());
        assertEquals(2, report.results().size());
    }
}
