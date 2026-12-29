package com.wipro.sms.student.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import com.wipro.sms.student.client.CourseClient;
import com.wipro.sms.student.dto.StudentRequest;
import com.wipro.sms.student.dto.StudentResponse;
import com.wipro.sms.student.exception.ResourceNotFoundException;
import com.wipro.sms.student.model.Student;
import com.wipro.sms.student.repository.StudentRepository;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    StudentRepository repository;

    @Mock
    KafkaTemplate<String, String> kafkaTemplate;

    @Mock
    CourseClient courseClient;

    StudentService service;
    StudentRequest request = new StudentRequest(
        "CS101",
        "Asha Rao",
        "asha@sms.local",
        "CSE",
        5,
        "9876543210",
        "Hyderabad"
    );

    @BeforeEach
    void setUp() {
        service = new StudentService(repository, kafkaTemplate, courseClient);
    }

    private Student savedStudent() {
        Student s = new Student();
        s.setId(1L);
        s.setRollNumber("CS101");
        s.setName("Asha Rao");
        s.setEmail("asha@sms.local");
        s.setDepartment("CSE");
        s.setSemester(5);
        s.setPhone("9876543210");
        s.setAddress("Hyderabad");
        return s;
    }

    @Test
    void createSavesAndPublishesKafkaEvent() {
        when(repository.existsByRollNumber("CS101")).thenReturn(false);
        when(repository.existsByEmail("asha@sms.local")).thenReturn(false);
        when(repository.save(any(Student.class))).thenReturn(savedStudent());
        when(kafkaTemplate.send(eq("student-events"), eq("1"), anyString())).thenReturn(
            CompletableFuture.completedFuture(mock(SendResult.class))
        );
        StudentResponse res = service.create(request);
        assertEquals("CS101", res.rollNumber());
        verify(kafkaTemplate).send(eq("student-events"), eq("1"), contains("StudentRegistered"));
    }

    @Test
    void createStillSucceedsWhenKafkaIsDown() {
        when(repository.existsByRollNumber("CS101")).thenReturn(false);
        when(repository.existsByEmail("asha@sms.local")).thenReturn(false);
        when(repository.save(any(Student.class))).thenReturn(savedStudent());
        when(kafkaTemplate.send(anyString(), anyString(), anyString())).thenThrow(new RuntimeException("broker down"));
        assertEquals("Asha Rao", service.create(request).name());
    }

    @Test
    void getByIdReturnsStudent() {
        when(repository.findById(1L)).thenReturn(Optional.of(savedStudent()));
        assertEquals("Asha Rao", service.getById(1L).name());
    }

    @Test
    void getByIdThrowsWhenMissing() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getById(99L));
    }

    @Test
    void deleteRemovesStudent() {
        Student s = savedStudent();
        when(repository.findById(1L)).thenReturn(Optional.of(s));
        service.delete(1L);
        verify(repository).delete(s);
    }
}
