package com.wipro.marksservice.dto;
import com.wipro.marksservice.entity.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;
public final class MarksDto { private MarksDto(){}
 public record MarksRequest(@NotNull Long studentId,@NotBlank String subject,
  @Min(0) @Max(100) int score) {}
 public record MarksResponse(Long id,Long studentId,String subject,int score){
  public static MarksResponse from(Marks m){return new MarksResponse(m.getId(),
   m.getStudentId(),m.getSubject(),m.getScore());} }
 public record ReceivedEventResponse(Long id,String payload,LocalDateTime receivedAt){
  public static ReceivedEventResponse from(ReceivedStudentEvent e){
   return new ReceivedEventResponse(e.getId(),e.getPayload(),e.getReceivedAt());} }
}
