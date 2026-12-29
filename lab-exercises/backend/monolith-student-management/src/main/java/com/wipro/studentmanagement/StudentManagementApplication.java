package com.wipro.studentmanagement;
import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
@SpringBootApplication
@OpenAPIDefinition(info=@Info(title="Student Management API (Monolith)",version="1.0.0",
 description="Wipro TalentNext backend lab: Student, Address, Department, Course and Marks modules"))
public class StudentManagementApplication {
 public static void main(String[] args){ SpringApplication.run(StudentManagementApplication.class,args); }
}
