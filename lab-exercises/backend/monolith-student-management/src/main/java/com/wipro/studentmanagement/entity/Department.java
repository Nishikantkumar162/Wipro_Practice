package com.wipro.studentmanagement.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.util.*;
@Entity @Table(name="departments")
public class Department {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,unique=true) private String name;
 @OneToMany(mappedBy="department",cascade=CascadeType.ALL,orphanRemoval=false)
 @JsonIgnore private List<Student> students=new ArrayList<>();
 public Department(){}
 public Department(String name){this.name=name;}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getName(){return name;} public void setName(String name){this.name=name;}
 public List<Student> getStudents(){return students;} public void setStudents(List<Student> s){this.students=s;}
}
