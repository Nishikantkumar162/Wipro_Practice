package com.wipro.courseservice.service;
import com.wipro.courseservice.dto.CourseDto.*;
import com.wipro.courseservice.entity.Course;
import com.wipro.courseservice.exception.ResourceNotFoundException;
import com.wipro.courseservice.repository.CourseRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @Transactional
public class CourseService {
 private final CourseRepository repo;
 public CourseService(CourseRepository repo){this.repo=repo;}
 public CourseResponse create(CourseRequest r){
  return CourseResponse.from(repo.save(new Course(r.courseCode(),r.courseName(),r.credits(),r.department())));}
 @Transactional(readOnly=true) public List<CourseResponse> all(){
  return repo.findAll().stream().map(CourseResponse::from).toList();}
 @Transactional(readOnly=true) public CourseResponse get(Long id){
  return CourseResponse.from(repo.findById(id)
   .orElseThrow(()->new ResourceNotFoundException("Course not found: "+id)));}
 public CourseResponse update(Long id,CourseRequest r){
  Course c=repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Course not found: "+id));
  c.setCourseCode(r.courseCode());c.setCourseName(r.courseName());
  c.setCredits(r.credits());c.setDepartment(r.department());
  return CourseResponse.from(repo.save(c));}
 public void delete(Long id){
  if(!repo.existsById(id)) throw new ResourceNotFoundException("Course not found: "+id);
  repo.deleteById(id);}
}
