package com.wipro.studentmanagement.dto;
import com.wipro.studentmanagement.entity.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.*;
public final class Dtos {
 private Dtos(){}
 public record AddressDto(String street,String city,String state,String postalCode){
  public static AddressDto from(Address a){ return a==null?null:
   new AddressDto(a.getStreet(),a.getCity(),a.getState(),a.getPostalCode()); }
  public Address toEntity(){ return new Address(street,city,state,postalCode); } }
 public record StudentRequest(
   @NotBlank(message="studentName must not be empty") String studentName,
   @NotBlank(message="department must not be empty") String department,
   @NotBlank(message="email must not be empty") @Email(message="email must be valid") String email,
   @Min(value=0,message="marks must be at least 0") @Max(value=100,message="marks must be at most 100") int marks,
   @Valid AddressDto address, Set<Long> courseIds) {}
 public record StudentResponse(Long studentId,String studentName,String department,String email,
   int marks,AddressDto address,Set<Long> courseIds){
  public static StudentResponse from(Student s){
   Set<Long> ids=new LinkedHashSet<>();
   s.getCourses().forEach(c->ids.add(c.getId()));
   return new StudentResponse(s.getStudentId(),s.getStudentName(),
    s.getDepartment()==null?null:s.getDepartment().getName(),s.getEmail(),s.getMarks(),
    AddressDto.from(s.getAddress()),ids); } }
 public record DepartmentRequest(@NotBlank(message="name must not be empty") String name) {}
 public record DepartmentResponse(Long id,String name,List<Long> studentIds){
  public static DepartmentResponse from(Department d){
   List<Long> ids=new ArrayList<>(); d.getStudents().forEach(s->ids.add(s.getStudentId()));
   return new DepartmentResponse(d.getId(),d.getName(),ids); } }
 public record CourseRequest(@NotBlank String courseCode,@NotBlank String courseName,
   @Min(1) @Max(10) int credits) {}
 public record CourseResponse(Long id,String courseCode,String courseName,int credits){
  public static CourseResponse from(Course c){
   return new CourseResponse(c.getId(),c.getCourseCode(),c.getCourseName(),c.getCredits()); } }
 public record MarksRequest(@NotNull Long studentId,@NotBlank String subject,
   @Min(0) @Max(100) int score) {}
 public record MarksResponse(Long id,Long studentId,String subject,int score){
  public static MarksResponse from(Marks m){
   return new MarksResponse(m.getId(),m.getStudent().getStudentId(),m.getSubject(),m.getScore()); } }
}
