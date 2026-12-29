package com.wipro.marksservice.service;
import com.wipro.marksservice.dto.MarksDto.*;
import com.wipro.marksservice.entity.Marks;
import com.wipro.marksservice.exception.ResourceNotFoundException;
import com.wipro.marksservice.repository.*;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service @Transactional
public class MarksService {
 private final MarksRepository repo;
 private final ReceivedStudentEventRepository events;
 public MarksService(MarksRepository repo,ReceivedStudentEventRepository events){
  this.repo=repo;this.events=events;}
 public MarksResponse create(MarksRequest r){
  return MarksResponse.from(repo.save(new Marks(r.studentId(),r.subject(),r.score())));}
 @Transactional(readOnly=true) public List<MarksResponse> all(){
  return repo.findAll().stream().map(MarksResponse::from).toList();}
 @Transactional(readOnly=true) public MarksResponse get(Long id){
  return MarksResponse.from(repo.findById(id)
   .orElseThrow(()->new ResourceNotFoundException("Marks not found: "+id)));}
 @Transactional(readOnly=true) public List<MarksResponse> forStudent(Long studentId){
  return repo.findByStudentId(studentId).stream().map(MarksResponse::from).toList();}
 public MarksResponse update(Long id,MarksRequest r){
  Marks m=repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Marks not found: "+id));
  m.setStudentId(r.studentId());m.setSubject(r.subject());m.setScore(r.score());
  return MarksResponse.from(repo.save(m));}
 public void delete(Long id){
  if(!repo.existsById(id)) throw new ResourceNotFoundException("Marks not found: "+id);
  repo.deleteById(id);}
 @Transactional(readOnly=true) public List<ReceivedEventResponse> receivedEvents(){
  return events.findAll().stream().map(ReceivedEventResponse::from).toList();}
}
