package com.wipro.studentservice.entity;
import jakarta.persistence.*;
@Entity @Table(name="students")
public class Student {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long studentId;
 @Column(nullable=false) private String studentName;
 @Column(nullable=false) private String department;
 @Column(nullable=false,unique=true) private String email;
 private int marks;
 private Long courseId;
 public Student(){}
 public Student(String studentName,String department,String email,int marks,Long courseId){
  this.studentName=studentName;this.department=department;this.email=email;
  this.marks=marks;this.courseId=courseId;}
 public Long getStudentId(){return studentId;} public void setStudentId(Long id){studentId=id;}
 public String getStudentName(){return studentName;} public void setStudentName(String v){studentName=v;}
 public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public int getMarks(){return marks;} public void setMarks(int v){marks=v;}
 public Long getCourseId(){return courseId;} public void setCourseId(Long v){courseId=v;}
}
