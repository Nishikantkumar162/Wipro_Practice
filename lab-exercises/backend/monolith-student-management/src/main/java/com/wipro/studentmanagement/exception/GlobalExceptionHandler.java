package com.wipro.studentmanagement.exception;
import jakarta.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.*;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
@RestControllerAdvice
public class GlobalExceptionHandler {
 private ResponseEntity<ErrorResponse> build(HttpStatus s,String msg,HttpServletRequest r,Map<String,String> v){
  return ResponseEntity.status(s).body(new ErrorResponse(LocalDateTime.now(),s.value(),
   s.getReasonPhrase(),msg,r.getRequestURI(),v==null?Map.of():v));}
 @ExceptionHandler({StudentNotFoundException.class,ResourceNotFoundException.class})
 ResponseEntity<ErrorResponse> notFound(RuntimeException e,HttpServletRequest r){
  return build(HttpStatus.NOT_FOUND,e.getMessage(),r,null);}
 @ExceptionHandler(DuplicateStudentException.class)
 ResponseEntity<ErrorResponse> duplicate(DuplicateStudentException e,HttpServletRequest r){
  return build(HttpStatus.CONFLICT,e.getMessage(),r,null);}
 @ExceptionHandler(InvalidMarksException.class)
 ResponseEntity<ErrorResponse> invalidMarks(InvalidMarksException e,HttpServletRequest r){
  return build(HttpStatus.BAD_REQUEST,e.getMessage(),r,null);}
 @ExceptionHandler(MethodArgumentNotValidException.class)
 ResponseEntity<ErrorResponse> validation(MethodArgumentNotValidException e,HttpServletRequest r){
  Map<String,String> errors=new LinkedHashMap<>();
  e.getBindingResult().getFieldErrors().forEach(fe->errors.put(fe.getField(),fe.getDefaultMessage()));
  return build(HttpStatus.BAD_REQUEST,"Validation failed",r,errors);}
 @ExceptionHandler(Exception.class)
 ResponseEntity<ErrorResponse> generic(Exception e,HttpServletRequest r){
  return build(HttpStatus.INTERNAL_SERVER_ERROR,"Unexpected error: "+e.getMessage(),r,null);}
}
