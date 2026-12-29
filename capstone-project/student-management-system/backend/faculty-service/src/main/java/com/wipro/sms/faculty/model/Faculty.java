package com.wipro.sms.faculty.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "faculty")
public class Faculty {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "must not be blank")
    @Column(nullable = false)
    private String name;

    @NotBlank
    @Email(message = "must be a valid email")
    @Column(nullable = false, unique = true)
    private String email;

    @NotBlank(message = "must not be blank")
    @Column(nullable = false)
    private String department;

    @NotBlank(message = "must not be blank")
    @Column(nullable = false)
    private String designation;

    @NotBlank(message = "must not be blank")
    @Column(nullable = false)
    private String subject;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }
}
