package com.wipro.studentmanagement.controller;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
@SpringBootTest @AutoConfigureMockMvc @ActiveProfiles("test")
class StudentControllerIntegrationTest {
 @Autowired MockMvc mockMvc;
 private static final String BODY="""
  {"studentName":"Asha Rao","department":"CSE","email":"asha.it@example.com","marks":88,
   "address":{"street":"1 Main St","city":"Patna","state":"Bihar","postalCode":"800001"},
   "courseIds":[]}""";
 @Test void createThenFetchStudent() throws Exception {
  String created=mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(BODY))
   .andExpect(status().isCreated())
   .andExpect(jsonPath("$.studentName").value("Asha Rao"))
   .andExpect(jsonPath("$.department").value("CSE"))
   .andReturn().getResponse().getContentAsString();
  long id=Long.parseLong(created.replaceAll(".*\"studentId\":(\\d+).*","$1"));
  mockMvc.perform(get("/students/"+id)).andExpect(status().isOk())
   .andExpect(jsonPath("$.email").value("asha.it@example.com"));
  mockMvc.perform(get("/students/paged/by-marks").param("page","0").param("size","5"))
   .andExpect(status().isOk()).andExpect(jsonPath("$.content").isArray());
  mockMvc.perform(delete("/students/"+id)).andExpect(status().isNoContent());}
 @Test void invalidStudent_returns400WithValidationErrors() throws Exception {
  mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
    .content("{\"studentName\":\"\",\"department\":\"CSE\",\"email\":\"not-an-email\",\"marks\":140}"))
   .andExpect(status().isBadRequest())
   .andExpect(jsonPath("$.status").value(400))
   .andExpect(jsonPath("$.validationErrors.studentName").exists());}
 @Test void missingStudent_returns404() throws Exception {
  mockMvc.perform(get("/students/999999")).andExpect(status().isNotFound())
   .andExpect(jsonPath("$.message").exists());}
}
