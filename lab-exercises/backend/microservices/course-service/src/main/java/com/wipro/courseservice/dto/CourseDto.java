package com.wipro.courseservice.dto;
import com.wipro.courseservice.entity.Course;
import jakarta.validation.constraints.*;
public final class CourseDto { private CourseDto(){}
 public record CourseRequest(@NotBlank String courseCode,@NotBlank String courseName,
  @Min(1) @Max(10) int credits,@NotBlank String department) {}
 public record CourseResponse(Long id,String courseCode,String courseName,int credits,String department){
  public static CourseResponse from(Course c){return new CourseResponse(c.getId(),c.getCourseCode(),
   c.getCourseName(),c.getCredits(),c.getDepartment());} }
}
