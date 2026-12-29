package com.wipro.studentmanagement.service;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import com.wipro.studentmanagement.dto.Dtos.*;
import com.wipro.studentmanagement.entity.*;
import com.wipro.studentmanagement.exception.*;
import com.wipro.studentmanagement.repository.*;
import java.util.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
@ExtendWith(MockitoExtension.class)
class StudentServiceTest {
 @Mock StudentRepository students;
 @Mock DepartmentRepository departments;
 @Mock CourseRepository courses;
 @InjectMocks StudentService service;
 private Student sample(){
  Student s=new Student("Asha Rao",new Department("CSE"),"asha@example.com",88);
  s.setStudentId(1L); return s;}
 @Test void createStudent_savesAndReturnsResponse(){
  StudentRequest req=new StudentRequest("Asha Rao","CSE","asha@example.com",88,
   new AddressDto("1 Main St","Patna","Bihar","800001"),Set.of());
  when(students.existsByEmailIgnoreCase("asha@example.com")).thenReturn(false);
  when(departments.findByNameIgnoreCase("CSE")).thenReturn(Optional.of(new Department("CSE")));
  when(students.save(any(Student.class))).thenAnswer(inv->{
   Student s=inv.getArgument(0); s.setStudentId(1L); return s;});
  StudentResponse res=service.create(req);
  assertEquals(1L,res.studentId()); assertEquals("Asha Rao",res.studentName());
  assertEquals("CSE",res.department()); assertEquals(88,res.marks());
  verify(students).save(any(Student.class));}
 @Test void getById_returnsStudent(){
  when(students.findById(1L)).thenReturn(Optional.of(sample()));
  StudentResponse res=service.getById(1L);
  assertEquals("asha@example.com",res.email());
  verify(students).findById(1L);}
 @Test void getById_notFound_throwsStudentNotFound(){
  when(students.findById(99L)).thenReturn(Optional.empty());
  assertThrows(StudentNotFoundException.class,()->service.getById(99L));
  verify(students).findById(99L);}
 @Test void create_duplicateEmail_throws(){
  StudentRequest req=new StudentRequest("Asha Rao","CSE","asha@example.com",88,null,Set.of());
  when(students.existsByEmailIgnoreCase("asha@example.com")).thenReturn(true);
  assertThrows(DuplicateStudentException.class,()->service.create(req));
  verify(students,never()).save(any());}
 @Test void create_invalidMarks_throws(){
  StudentRequest req=new StudentRequest("Asha Rao","CSE","asha@example.com",140,null,Set.of());
  assertThrows(InvalidMarksException.class,()->service.create(req));
  verify(students,never()).save(any());}
 @Test void delete_existingStudent_deletes(){
  when(students.existsById(1L)).thenReturn(true);
  service.delete(1L);
  verify(students).deleteById(1L);}
 @Test void delete_missingStudent_throws(){
  when(students.existsById(99L)).thenReturn(false);
  assertThrows(StudentNotFoundException.class,()->service.delete(99L));
  verify(students,never()).deleteById(any());}
}
