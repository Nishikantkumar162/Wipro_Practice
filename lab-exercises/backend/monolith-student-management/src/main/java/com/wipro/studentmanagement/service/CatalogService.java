package com.wipro.studentmanagement.service;
import com.wipro.studentmanagement.dto.Dtos.*;
import com.wipro.studentmanagement.entity.*;
import com.wipro.studentmanagement.exception.*;
import com.wipro.studentmanagement.repository.*;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
/** Course, Department and Marks modules of the monolith. */
@Service @Transactional
public class CatalogService {
 private final DepartmentRepository departments;
 private final CourseRepository courses;
 private final MarksRepository marksRepo;
 private final StudentRepository students;
 public CatalogService(DepartmentRepository d,CourseRepository c,MarksRepository m,StudentRepository s){
  departments=d;courses=c;marksRepo=m;students=s;}
 public DepartmentResponse createDepartment(DepartmentRequest r){
  if(departments.existsByNameIgnoreCase(r.name()))
   throw new DuplicateStudentException("Department already exists: "+r.name());
  return DepartmentResponse.from(departments.save(new Department(r.name().trim())));}
 @Transactional(readOnly=true) public List<DepartmentResponse> listDepartments(){
  return departments.findAll().stream().map(DepartmentResponse::from).toList();}
 @Transactional(readOnly=true) public DepartmentResponse getDepartment(Long id){
  return DepartmentResponse.from(departments.findById(id)
   .orElseThrow(()->new ResourceNotFoundException("Department not found: "+id)));}
 public void deleteDepartment(Long id){
  if(!departments.existsById(id)) throw new ResourceNotFoundException("Department not found: "+id);
  departments.deleteById(id);}
 public CourseResponse createCourse(CourseRequest r){
  if(courses.existsByCourseCodeIgnoreCase(r.courseCode()))
   throw new DuplicateStudentException("Course already exists: "+r.courseCode());
  return CourseResponse.from(courses.save(new Course(r.courseCode(),r.courseName(),r.credits())));}
 @Transactional(readOnly=true) public List<CourseResponse> listCourses(){
  return courses.findAll().stream().map(CourseResponse::from).toList();}
 @Transactional(readOnly=true) public CourseResponse getCourse(Long id){
  return CourseResponse.from(courses.findById(id)
   .orElseThrow(()->new ResourceNotFoundException("Course not found: "+id)));}
 public CourseResponse updateCourse(Long id,CourseRequest r){
  Course c=courses.findById(id).orElseThrow(()->new ResourceNotFoundException("Course not found: "+id));
  c.setCourseCode(r.courseCode());c.setCourseName(r.courseName());c.setCredits(r.credits());
  return CourseResponse.from(courses.save(c));}
 public void deleteCourse(Long id){
  if(!courses.existsById(id)) throw new ResourceNotFoundException("Course not found: "+id);
  courses.deleteById(id);}
 public MarksResponse createMarks(MarksRequest r){
  if(r.score()<0||r.score()>100) throw new InvalidMarksException("Score must be between 0 and 100");
  Student s=students.findById(r.studentId())
   .orElseThrow(()->new StudentNotFoundException("Student not found: "+r.studentId()));
  return MarksResponse.from(marksRepo.save(new Marks(r.subject(),r.score(),s)));}
 @Transactional(readOnly=true) public List<MarksResponse> listMarks(){
  return marksRepo.findAll().stream().map(MarksResponse::from).toList();}
 @Transactional(readOnly=true) public List<MarksResponse> marksForStudent(Long studentId){
  return marksRepo.findByStudentStudentId(studentId).stream().map(MarksResponse::from).toList();}
 @Transactional(readOnly=true) public Double averageForStudent(Long studentId){
  Double avg=marksRepo.findAverageScoreByStudent(studentId); return avg==null?0.0:avg;}
 public void deleteMarks(Long id){
  if(!marksRepo.existsById(id)) throw new ResourceNotFoundException("Marks not found: "+id);
  marksRepo.deleteById(id);}
}
