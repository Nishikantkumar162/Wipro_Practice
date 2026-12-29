package com.wipro.marksservice.entity;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="received_student_events")
public class ReceivedStudentEvent {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(length=1000) private String payload;
 private LocalDateTime receivedAt;
 public ReceivedStudentEvent(){}
 public ReceivedStudentEvent(String payload,LocalDateTime receivedAt){
  this.payload=payload;this.receivedAt=receivedAt;}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getPayload(){return payload;} public void setPayload(String v){payload=v;}
 public LocalDateTime getReceivedAt(){return receivedAt;}
 public void setReceivedAt(LocalDateTime v){receivedAt=v;}
}
