package com.wipro.sms.notification.consumer;

import com.wipro.sms.notification.service.NotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

/** Stores every StudentRegistered event published by student-service as a notification. */
@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    private final NotificationService service;

    public StudentEventConsumer(NotificationService service) {
        this.service = service;
    }

    @KafkaListener(topics = "student-events", groupId = "notification-service")
    public void consume(String payload) {
        log.info("Received student event: {}", payload);
        service.save("StudentRegistered", payload);
    }
}
