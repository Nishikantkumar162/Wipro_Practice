package com.wipro.marksservice.entity;
import jakarta.persistence.*;
@Entity @Table(name="marks")
public class Marks {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private Long studentId;
 @Column(nullable=false) private String subject;
 private int score;
 public Marks(){}
 public Marks(Long studentId,String subject,int score){
  this.studentId=studentId;this.subject=subject;this.score=score;}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public Long getStudentId(){return studentId;} public void setStudentId(Long v){studentId=v;}
 public String getSubject(){return subject;} public void setSubject(String v){subject=v;}
 public int getScore(){return score;} public void setScore(int v){score=v;}
}
