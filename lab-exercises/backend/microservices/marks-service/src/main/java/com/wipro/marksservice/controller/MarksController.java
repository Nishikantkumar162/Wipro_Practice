package com.wipro.marksservice.controller;
import com.wipro.marksservice.dto.MarksDto.*;
import com.wipro.marksservice.service.MarksService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/marks") @Tag(name="Marks")
public class MarksController {
 private final MarksService service;
 public MarksController(MarksService service){this.service=service;}
 @Operation(summary="Create marks record") @PostMapping
 public ResponseEntity<MarksResponse> create(@Valid @RequestBody MarksRequest r){
  return ResponseEntity.status(HttpStatus.CREATED).body(service.create(r));}
 @GetMapping public List<MarksResponse> all(){return service.all();}
 @GetMapping("/{id}") public MarksResponse get(@PathVariable Long id){return service.get(id);}
 @GetMapping("/student/{studentId}") public List<MarksResponse> forStudent(
  @PathVariable Long studentId){return service.forStudent(studentId);}
 @PutMapping("/{id}") public MarksResponse update(@PathVariable Long id,
  @Valid @RequestBody MarksRequest r){return service.update(id,r);}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){
  service.delete(id); return ResponseEntity.noContent().build();}
 @Operation(summary="Student registration events received from Kafka topic student-events")
 @GetMapping("/events") public List<ReceivedEventResponse> events(){
  return service.receivedEvents();}
}
