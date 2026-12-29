package com.wipro.courseservice.entity;
import jakarta.persistence.*;
@Entity @Table(name="courses")
public class Course {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,unique=true) private String courseCode;
 @Column(nullable=false) private String courseName;
 private int credits; private String department;
 public Course(){}
 public Course(String courseCode,String courseName,int credits,String department){
  this.courseCode=courseCode;this.courseName=courseName;this.credits=credits;this.department=department;}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getCourseCode(){return courseCode;} public void setCourseCode(String v){courseCode=v;}
 public String getCourseName(){return courseName;} public void setCourseName(String v){courseName=v;}
 public int getCredits(){return credits;} public void setCredits(int v){credits=v;}
 public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
}
