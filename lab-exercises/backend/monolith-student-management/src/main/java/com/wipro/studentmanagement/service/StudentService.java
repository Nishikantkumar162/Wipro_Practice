package com.wipro.studentmanagement.service;
import com.wipro.studentmanagement.dto.Dtos.*;
import com.wipro.studentmanagement.entity.*;
import com.wipro.studentmanagement.exception.*;
import com.wipro.studentmanagement.repository.*;
import java.util.*;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @Transactional
public class StudentService {
 private final StudentRepository students;
 private final DepartmentRepository departments;
 private final CourseRepository courses;
 public StudentService(StudentRepository students,DepartmentRepository departments,CourseRepository courses){
  this.students=students;this.departments=departments;this.courses=courses;}
 private void validateMarks(int marks){
  if(marks<0||marks>100) throw new InvalidMarksException("Marks must be between 0 and 100, got "+marks);}
 private Department resolveDepartment(String name){
  return departments.findByNameIgnoreCase(name.trim())
   .orElseGet(()->departments.save(new Department(name.trim())));}
 private Set<Course> resolveCourses(Set<Long> ids){
  Set<Course> result=new HashSet<>();
  if(ids!=null) for(Long id:ids) result.add(courses.findById(id)
   .orElseThrow(()->new ResourceNotFoundException("Course not found: "+id)));
  return result;}
 public StudentResponse create(StudentRequest req){
  validateMarks(req.marks());
  if(students.existsByEmailIgnoreCase(req.email()))
   throw new DuplicateStudentException("Student already exists with email "+req.email());
  Student s=new Student(req.studentName().trim(),resolveDepartment(req.department()),
   req.email().trim(),req.marks());
  if(req.address()!=null) s.setAddress(req.address().toEntity());
  s.setCourses(resolveCourses(req.courseIds()));
  return StudentResponse.from(students.save(s));}
 @Transactional(readOnly=true)
 public StudentResponse getById(Long id){
  return StudentResponse.from(students.findById(id)
   .orElseThrow(()->new StudentNotFoundException("Student not found: "+id)));}
 @Transactional(readOnly=true)
 public List<StudentResponse> getAll(){
  return students.findAll().stream().map(StudentResponse::from).toList();}
 public StudentResponse update(Long id,StudentRequest req){
  validateMarks(req.marks());
  Student s=students.findById(id)
   .orElseThrow(()->new StudentNotFoundException("Student not found: "+id));
  students.findByEmailIgnoreCase(req.email())
   .filter(other->!other.getStudentId().equals(id))
   .ifPresent(other->{throw new DuplicateStudentException(
     "Student already exists with email "+req.email());});
  s.setStudentName(req.studentName().trim());
  s.setDepartment(resolveDepartment(req.department()));
  s.setEmail(req.email().trim()); s.setMarks(req.marks());
  if(req.address()!=null){
   if(s.getAddress()==null) s.setAddress(req.address().toEntity());
   else { Address a=s.getAddress(); a.setStreet(req.address().street());
    a.setCity(req.address().city()); a.setState(req.address().state());
    a.setPostalCode(req.address().postalCode()); } }
  s.setCourses(resolveCourses(req.courseIds()));
  return StudentResponse.from(students.save(s));}
 public void delete(Long id){
  if(!students.existsById(id)) throw new StudentNotFoundException("Student not found: "+id);
  students.deleteById(id);}
 @Transactional(readOnly=true)
 public List<StudentResponse> byDepartment(String department){
  return students.findByDepartment(department).stream().map(StudentResponse::from).toList();}
 @Transactional(readOnly=true)
 public List<StudentResponse> byName(String name){
  return students.findByStudentName(name).stream().map(StudentResponse::from).toList();}
 @Transactional(readOnly=true)
 public List<StudentResponse> marksGreaterThan(int marks){
  validateMarks(marks);
  return students.findByMarksGreaterThan(marks).stream().map(StudentResponse::from).toList();}
 @Transactional(readOnly=true)
 public Page<StudentResponse> page(int page,int size,String sortProperty,Sort.Direction dir){
  Pageable pageable=PageRequest.of(page,size,Sort.by(dir,sortProperty));
  return students.findAll(pageable).map(StudentResponse::from);}
 @Transactional(readOnly=true)
 public Page<StudentResponse> pageByDepartment(String department,int page,int size){
  Pageable pageable=PageRequest.of(page,size,Sort.by(Sort.Direction.ASC,"studentName"));
  return students.findPageByDepartment(department,pageable).map(StudentResponse::from);}
}
