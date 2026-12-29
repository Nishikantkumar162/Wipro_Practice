package com.wipro.studentmanagement.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.util.*;
@Entity @Table(name="courses")
public class Course {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,unique=true) private String courseCode;
 @Column(nullable=false) private String courseName;
 private int credits;
 @ManyToMany(mappedBy="courses") @JsonIgnore private Set<Student> students=new HashSet<>();
 public Course(){}
 public Course(String courseCode,String courseName,int credits){
  this.courseCode=courseCode;this.courseName=courseName;this.credits=credits;}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getCourseCode(){return courseCode;} public void setCourseCode(String v){courseCode=v;}
 public String getCourseName(){return courseName;} public void setCourseName(String v){courseName=v;}
 public int getCredits(){return credits;} public void setCredits(int v){credits=v;}
 public Set<Student> getStudents(){return students;} public void setStudents(Set<Student> s){students=s;}
}
