package com.wipro.studentmanagement.controller;
import com.wipro.studentmanagement.dto.Dtos.*;
import com.wipro.studentmanagement.service.StudentService;
import io.swagger.v3.oas.annotations.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/students") @Tag(name="Students",description="Student CRUD, search, pagination and sorting")
public class StudentController {
 private final StudentService service;
 public StudentController(StudentService service){this.service=service;}
 @Operation(summary="Create a student") @PostMapping
 public ResponseEntity<StudentResponse> create(@Valid @RequestBody StudentRequest r){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.create(r));}
 @Operation(summary="List all students") @GetMapping
 public List<StudentResponse> all(){return service.getAll();}
 @Operation(summary="Get a student by id") @GetMapping("/{id}")
 public StudentResponse byId(@PathVariable Long id){return service.getById(id);}
 @Operation(summary="Update a student") @PutMapping("/{id}")
 public StudentResponse update(@PathVariable Long id,@Valid @RequestBody StudentRequest r){
  return service.update(id,r);}
 @Operation(summary="Delete a student") @DeleteMapping("/{id}")
 public ResponseEntity<Void> delete(@PathVariable Long id){
  service.delete(id); return ResponseEntity.noContent().build();}
 @Operation(summary="Find students by department (JPQL)") @GetMapping("/search/by-department")
 public List<StudentResponse> byDepartment(@RequestParam String department){
  return service.byDepartment(department);}
 @Operation(summary="Find students by name") @GetMapping("/search/by-name")
 public List<StudentResponse> byName(@RequestParam String name){return service.byName(name);}
 @Operation(summary="Find students with marks greater than a value") @GetMapping("/search/marks-greater-than")
 public List<StudentResponse> marksGreaterThan(@RequestParam int marks){
  return service.marksGreaterThan(marks);}
 @Operation(summary="Paged students sorted by name") @GetMapping("/paged/by-name")
 public Page<StudentResponse> pagedByName(@RequestParam(defaultValue="0") int page,
   @RequestParam(defaultValue="10") int size){
  return service.page(page,size,"studentName",Sort.Direction.ASC);}
 @Operation(summary="Paged students sorted by marks (highest first)") @GetMapping("/paged/by-marks")
 public Page<StudentResponse> pagedByMarks(@RequestParam(defaultValue="0") int page,
   @RequestParam(defaultValue="10") int size){
  return service.page(page,size,"marks",Sort.Direction.DESC);}
 @Operation(summary="Paged students filtered by department, sorted by name")
 @GetMapping("/paged/by-department")
 public Page<StudentResponse> pagedByDepartment(@RequestParam String department,
   @RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="10") int size){
  return service.pageByDepartment(department,page,size);}
}
