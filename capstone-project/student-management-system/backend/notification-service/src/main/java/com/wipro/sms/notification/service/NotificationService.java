package com.wipro.sms.notification.service;

import com.wipro.sms.notification.dto.NotificationResponse;
import com.wipro.sms.notification.exception.ResourceNotFoundException;
import com.wipro.sms.notification.model.Notification;
import com.wipro.sms.notification.repository.NotificationRepository;
import java.time.LocalDateTime;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class NotificationService {

    private final NotificationRepository repository;

    public NotificationService(NotificationRepository repository) {
        this.repository = repository;
    }

    public Notification save(String eventType, String message) {
        Notification n = new Notification();
        n.setEventType(eventType);
        n.setMessage(message);
        n.setReceivedAt(LocalDateTime.now());
        n.setReadFlag(false);
        return repository.save(n);
    }

    @Transactional(readOnly = true)
    public Page<NotificationResponse> list(Pageable pageable) {
        return repository.findAll(pageable).map(NotificationResponse::from);
    }

    public NotificationResponse markRead(Long id) {
        Notification n = repository
            .findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id " + id));
        n.setReadFlag(true);
        return NotificationResponse.from(repository.save(n));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) throw new ResourceNotFoundException("Notification not found with id " + id);
        repository.deleteById(id);
    }
}
