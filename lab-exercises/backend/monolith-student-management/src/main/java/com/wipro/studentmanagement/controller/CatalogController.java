package com.wipro.studentmanagement.controller;
import com.wipro.studentmanagement.dto.Dtos.*;
import com.wipro.studentmanagement.service.CatalogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@RestController @Tag(name="Catalog",description="Department, Course and Marks modules")
public class CatalogController {
 private final CatalogService service;
 public CatalogController(CatalogService service){this.service=service;}
 @Operation(summary="Create department") @PostMapping("/departments")
 public ResponseEntity<DepartmentResponse> createDept(@Valid @RequestBody DepartmentRequest r){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.createDepartment(r));}
 @GetMapping("/departments") public List<DepartmentResponse> departments(){return service.listDepartments();}
 @GetMapping("/departments/{id}") public DepartmentResponse department(@PathVariable Long id){
  return service.getDepartment(id);}
 @DeleteMapping("/departments/{id}") public ResponseEntity<Void> deleteDept(@PathVariable Long id){
  service.deleteDepartment(id); return ResponseEntity.noContent().build();}
 @Operation(summary="Create course") @PostMapping("/courses")
 public ResponseEntity<CourseResponse> createCourse(@Valid @RequestBody CourseRequest r){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.createCourse(r));}
 @GetMapping("/courses") public List<CourseResponse> courses(){return service.listCourses();}
 @GetMapping("/courses/{id}") public CourseResponse course(@PathVariable Long id){return service.getCourse(id);}
 @PutMapping("/courses/{id}") public CourseResponse updateCourse(@PathVariable Long id,
   @Valid @RequestBody CourseRequest r){return service.updateCourse(id,r);}
 @DeleteMapping("/courses/{id}") public ResponseEntity<Void> deleteCourse(@PathVariable Long id){
  service.deleteCourse(id); return ResponseEntity.noContent().build();}
 @Operation(summary="Add a marks record for a student") @PostMapping("/marks")
 public ResponseEntity<MarksResponse> createMarks(@Valid @RequestBody MarksRequest r){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.createMarks(r));}
 @GetMapping("/marks") public List<MarksResponse> marks(){return service.listMarks();}
 @GetMapping("/marks/student/{studentId}") public List<MarksResponse> marksForStudent(
   @PathVariable Long studentId){return service.marksForStudent(studentId);}
 @GetMapping("/marks/student/{studentId}/average")
 public Map<String,Object> average(@PathVariable Long studentId){
  return Map.of("studentId",studentId,"averageScore",service.averageForStudent(studentId));}
 @DeleteMapping("/marks/{id}") public ResponseEntity<Void> deleteMarks(@PathVariable Long id){
  service.deleteMarks(id); return ResponseEntity.noContent().build();}
}
