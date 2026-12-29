package com.wipro.sms.notification.dto;

import com.wipro.sms.notification.model.Notification;
import java.time.LocalDateTime;

public record NotificationResponse(
    Long id,
    String eventType,
    String message,
    LocalDateTime receivedAt,
    boolean readFlag
) {
    public static NotificationResponse from(Notification n) {
        return new NotificationResponse(n.getId(), n.getEventType(), n.getMessage(), n.getReceivedAt(), n.isReadFlag());
    }
}
