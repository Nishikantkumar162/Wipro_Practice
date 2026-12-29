package com.wipro.courseservice.controller;
import com.wipro.courseservice.dto.CourseDto.*;
import com.wipro.courseservice.service.CourseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/courses") @Tag(name="Courses")
public class CourseController {
 private final CourseService service;
 public CourseController(CourseService service){this.service=service;}
 @Operation(summary="Create course") @PostMapping
 public ResponseEntity<CourseResponse> create(@Valid @RequestBody CourseRequest r){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.create(r));}
 @GetMapping public List<CourseResponse> all(){return service.all();}
 @GetMapping("/{id}") public CourseResponse get(@PathVariable Long id){return service.get(id);}
 @PutMapping("/{id}") public CourseResponse update(@PathVariable Long id,
  @Valid @RequestBody CourseRequest r){return service.update(id,r);}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){
  service.delete(id); return ResponseEntity.noContent().build();}
}
