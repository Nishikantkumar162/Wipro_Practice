package com.wipro.marksservice.kafka;
import com.wipro.marksservice.entity.ReceivedStudentEvent;
import com.wipro.marksservice.repository.ReceivedStudentEventRepository;
import java.time.LocalDateTime;
import org.slf4j.*;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
/** Consumes student registration events published by student-service.
 *  If Kafka is absent the listener container keeps retrying in the
 *  background; the REST API still starts and serves requests. */
@Component
public class StudentEventConsumer {
 private static final Logger log=LoggerFactory.getLogger(StudentEventConsumer.class);
 private final ReceivedStudentEventRepository repo;
 public StudentEventConsumer(ReceivedStudentEventRepository repo){this.repo=repo;}
 @KafkaListener(topics="${app.kafka.student-events-topic:student-events}",
  groupId="marks-service-group")
 public void onStudentEvent(String payload){
  log.info("Received student event from Kafka: {}",payload);
  repo.save(new ReceivedStudentEvent(payload,LocalDateTime.now()));}
}
