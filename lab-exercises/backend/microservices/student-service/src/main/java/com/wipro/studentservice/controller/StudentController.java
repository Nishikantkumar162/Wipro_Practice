package com.wipro.studentservice.controller;
import com.wipro.studentservice.dto.StudentDto.*;
import com.wipro.studentservice.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/students") @Tag(name="Students")
public class StudentController {
 private final StudentService service;
 public StudentController(StudentService service){this.service=service;}
 @Operation(summary="Create student (also publishes a Kafka student-events message)") @PostMapping
 public ResponseEntity<StudentResponse> create(@Valid @RequestBody StudentRequest r){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.create(r));}
 @GetMapping public List<StudentResponse> all(){return service.all();}
 @GetMapping("/{id}") public StudentResponse get(@PathVariable Long id){return service.get(id);}
 @PutMapping("/{id}") public StudentResponse update(@PathVariable Long id,
  @Valid @RequestBody StudentRequest r){return service.update(id,r);}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){
  service.delete(id); return ResponseEntity.noContent().build();}
 @Operation(summary="Student + course via OpenFeign, protected by Resilience4J circuit breaker")
 @GetMapping("/{id}/with-course")
 public StudentWithCourseResponse withCourse(@PathVariable Long id){
  return service.getStudentWithCourse(id);}
}
