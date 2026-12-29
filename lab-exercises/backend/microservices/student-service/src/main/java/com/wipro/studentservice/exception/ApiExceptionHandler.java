package com.wipro.studentservice.exception;
import jakarta.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.*;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
@RestControllerAdvice
public class ApiExceptionHandler {
 public record ErrorResponse(LocalDateTime timestamp,int status,String error,String message,
  String path,Map<String,String> validationErrors) {}
 private ResponseEntity<ErrorResponse> build(HttpStatus s,String m,HttpServletRequest r,Map<String,String> v){
  return ResponseEntity.status(s).body(new ErrorResponse(LocalDateTime.now(),s.value(),
   s.getReasonPhrase(),m,r.getRequestURI(),v==null?Map.of():v));}
 @ExceptionHandler(ResourceNotFoundException.class)
 ResponseEntity<ErrorResponse> notFound(ResourceNotFoundException e,HttpServletRequest r){
  return build(HttpStatus.NOT_FOUND,e.getMessage(),r,null);}
 @ExceptionHandler(MethodArgumentNotValidException.class)
 ResponseEntity<ErrorResponse> validation(MethodArgumentNotValidException e,HttpServletRequest r){
  Map<String,String> errors=new LinkedHashMap<>();
  e.getBindingResult().getFieldErrors().forEach(fe->errors.put(fe.getField(),fe.getDefaultMessage()));
  return build(HttpStatus.BAD_REQUEST,"Validation failed",r,errors);}
}
