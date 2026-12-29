package com.wipro.studentservice.kafka;
import com.wipro.studentservice.entity.Student;
import org.slf4j.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;
/** Publishes student registration events. Sending is async and failures are
 *  only logged, so a missing Kafka broker never blocks startup or requests. */
@Component
public class StudentEventProducer {
 private static final Logger log=LoggerFactory.getLogger(StudentEventProducer.class);
 private final KafkaTemplate<String,String> kafka;
 private final String topic;
 public StudentEventProducer(KafkaTemplate<String,String> kafka,
   @Value("${app.kafka.student-events-topic:student-events}") String topic){
  this.kafka=kafka;this.topic=topic;}
 public void publishStudentRegistered(Student s){
  String payload="STUDENT_REGISTERED studentId="+s.getStudentId()
   +" name="+s.getStudentName()+" department="+s.getDepartment()+" email="+s.getEmail();
  try {
   kafka.send(topic,String.valueOf(s.getStudentId()),payload)
    .whenComplete((result,ex)->{
     if(ex!=null) log.warn("Kafka publish failed (broker unavailable?): {}",ex.getMessage());
     else log.info("Published to {} offset={} : {}",topic,
       result.getRecordMetadata().offset(),payload);});
  } catch (Exception ex) {
   log.warn("Kafka publish failed (broker unavailable?): {}",ex.getMessage());}
 }
}
