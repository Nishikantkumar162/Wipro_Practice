package com.wipro.sms.student.controller;

import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.wipro.sms.student.dto.StudentResponse;
import com.wipro.sms.student.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(StudentController.class)
class StudentControllerTest {

    @Autowired
    MockMvc mockMvc;

    @MockBean
    StudentService service;

    @Test
    void adminCanFetchStudentById() throws Exception {
        when(service.getById(1L)).thenReturn(
            new StudentResponse(1L, "CS101", "Asha Rao", "asha@sms.local", "CSE", 5, "9876543210", "Hyderabad")
        );
        mockMvc
            .perform(get("/api/students/1").with(user("admin").roles("ADMIN")))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.rollNumber").value("CS101"))
            .andExpect(jsonPath("$.name").value("Asha Rao"));
    }

    @Test
    void unauthenticatedRequestIsRejected() throws Exception {
        mockMvc.perform(get("/api/students/1")).andExpect(status().isUnauthorized());
    }
}
