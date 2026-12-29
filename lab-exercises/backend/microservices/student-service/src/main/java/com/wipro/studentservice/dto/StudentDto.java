package com.wipro.studentservice.dto;
import com.wipro.studentservice.entity.Student;
import jakarta.validation.constraints.*;
public final class StudentDto { private StudentDto(){}
 public record StudentRequest(@NotBlank String studentName,@NotBlank String department,
  @NotBlank @Email String email,@Min(0) @Max(100) int marks,Long courseId) {}
 public record StudentResponse(Long studentId,String studentName,String department,
  String email,int marks,Long courseId){
  public static StudentResponse from(Student s){return new StudentResponse(s.getStudentId(),
   s.getStudentName(),s.getDepartment(),s.getEmail(),s.getMarks(),s.getCourseId());} }
 public record CourseDto(Long id,String courseCode,String courseName,int credits,String department) {}
 public record StudentWithCourseResponse(StudentResponse student,CourseDto course,String courseStatus) {}
}
