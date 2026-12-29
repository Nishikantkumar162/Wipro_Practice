package com.wipro.studentmanagement.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
@Entity @Table(name="marks")
public class Marks {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String subject;
 private int score;
 @ManyToOne(fetch=FetchType.LAZY,optional=false)
 @JoinColumn(name="student_id",nullable=false) @JsonIgnore private Student student;
 public Marks(){}
 public Marks(String subject,int score,Student student){this.subject=subject;this.score=score;this.student=student;}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getSubject(){return subject;} public void setSubject(String v){subject=v;}
 public int getScore(){return score;} public void setScore(int v){score=v;}
 public Student getStudent(){return student;} public void setStudent(Student s){student=s;}
}
