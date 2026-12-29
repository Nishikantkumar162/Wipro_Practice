package com.wipro.studentservice.service;
import com.wipro.studentservice.client.CourseClient;
import com.wipro.studentservice.dto.StudentDto.*;
import com.wipro.studentservice.entity.Student;
import com.wipro.studentservice.exception.ResourceNotFoundException;
import com.wipro.studentservice.kafka.StudentEventProducer;
import com.wipro.studentservice.repository.StudentRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import java.util.List;
import org.slf4j.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @Transactional
public class StudentService {
 private static final Logger log=LoggerFactory.getLogger(StudentService.class);
 private final StudentRepository repo;
 private final CourseClient courseClient;
 private final StudentEventProducer producer;
 public StudentService(StudentRepository repo,CourseClient courseClient,StudentEventProducer producer){
  this.repo=repo;this.courseClient=courseClient;this.producer=producer;}
 public StudentResponse create(StudentRequest r){
  Student saved=repo.save(new Student(r.studentName(),r.department(),r.email(),r.marks(),r.courseId()));
  producer.publishStudentRegistered(saved);
  return StudentResponse.from(saved);}
 @Transactional(readOnly=true) public List<StudentResponse> all(){
  return repo.findAll().stream().map(StudentResponse::from).toList();}
 @Transactional(readOnly=true) public StudentResponse get(Long id){
  return StudentResponse.from(find(id));}
 public StudentResponse update(Long id,StudentRequest r){
  Student s=find(id);
  s.setStudentName(r.studentName());s.setDepartment(r.department());
  s.setEmail(r.email());s.setMarks(r.marks());s.setCourseId(r.courseId());
  return StudentResponse.from(repo.save(s));}
 public void delete(Long id){
  if(!repo.existsById(id)) throw new ResourceNotFoundException("Student not found: "+id);
  repo.deleteById(id);}
 private Student find(Long id){
  return repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Student not found: "+id));}
 /** Calls course-service through Feign, guarded by the "courseService" circuit breaker.
  *  After enough failures the breaker OPENs and the fallback answers immediately;
  *  after wait-duration-in-open-state it HALF_OPENs to probe recovery. */
 @CircuitBreaker(name="courseService",fallbackMethod="courseFallback")
 public StudentWithCourseResponse getStudentWithCourse(Long id){
  Student s=find(id);
  if(s.getCourseId()==null)
   return new StudentWithCourseResponse(StudentResponse.from(s),null,"NO_COURSE_ASSIGNED");
  CourseDto course=courseClient.getCourseById(s.getCourseId());
  return new StudentWithCourseResponse(StudentResponse.from(s),course,"COURSE_SERVICE_OK");}
 public StudentWithCourseResponse courseFallback(Long id,Throwable ex){
  log.warn("course-service call failed / circuit open for student {}: {}",id,ex.toString());
  Student s=find(id);
  return new StudentWithCourseResponse(StudentResponse.from(s),null,
   "COURSE_SERVICE_UNAVAILABLE_FALLBACK");}
}
