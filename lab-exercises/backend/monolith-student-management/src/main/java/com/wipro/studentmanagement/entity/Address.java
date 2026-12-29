package com.wipro.studentmanagement.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
@Entity @Table(name="addresses")
public class Address {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 private String street; private String city; private String state; private String postalCode;
 @OneToOne(mappedBy="address") @JsonIgnore private Student student;
 public Address(){}
 public Address(String street,String city,String state,String postalCode){
  this.street=street;this.city=city;this.state=state;this.postalCode=postalCode;}
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getStreet(){return street;} public void setStreet(String v){street=v;}
 public String getCity(){return city;} public void setCity(String v){city=v;}
 public String getState(){return state;} public void setState(String v){state=v;}
 public String getPostalCode(){return postalCode;} public void setPostalCode(String v){postalCode=v;}
 public Student getStudent(){return student;} public void setStudent(Student s){student=s;}
}
