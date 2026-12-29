package com.wipro.studentmanagement.entity;
import jakarta.persistence.*;
import java.util.*;
@Entity @Table(name="students")
public class Student {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long studentId;
 @Column(nullable=false) private String studentName;
 @ManyToOne(fetch=FetchType.LAZY,optional=false)
 @JoinColumn(name="department_id",nullable=false) private Department department;
 @Column(nullable=false,unique=true) private String email;
 private int marks;
 @OneToOne(cascade=CascadeType.ALL,orphanRemoval=true,fetch=FetchType.LAZY)
 @JoinColumn(name="address_id",unique=true) private Address address;
 @ManyToMany(fetch=FetchType.LAZY)
 @JoinTable(name="student_course",
   joinColumns=@JoinColumn(name="student_id"),
   inverseJoinColumns=@JoinColumn(name="course_id"))
 private Set<Course> courses=new HashSet<>();
 @OneToMany(mappedBy="student",cascade=CascadeType.ALL,orphanRemoval=true)
 private List<Marks> marksRecords=new ArrayList<>();
 public Student(){}
 public Student(String studentName,Department department,String email,int marks){
  this.studentName=studentName;this.department=department;this.email=email;this.marks=marks;}
 public Long getStudentId(){return studentId;} public void setStudentId(Long id){studentId=id;}
 public String getStudentName(){return studentName;} public void setStudentName(String v){studentName=v;}
 public Department getDepartment(){return department;} public void setDepartment(Department d){department=d;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public int getMarks(){return marks;} public void setMarks(int v){marks=v;}
 public Address getAddress(){return address;} public void setAddress(Address a){
  this.address=a; if(a!=null) a.setStudent(this);}
 public Set<Course> getCourses(){return courses;} public void setCourses(Set<Course> c){courses=c;}
 public List<Marks> getMarksRecords(){return marksRecords;} public void setMarksRecords(List<Marks> m){marksRecords=m;}
}
