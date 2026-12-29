package com.wipro.sms.auth.controller;

import com.wipro.sms.auth.dto.AuthDtos.*;
import com.wipro.sms.auth.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication")
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/register")
    @Operation(summary = "Register a new user (public)")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.register(req));
    }

    @PostMapping("/login")
    @Operation(summary = "Log in and receive a JWT (public)")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        return service.login(req);
    }

    @GetMapping("/me")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY','STUDENT')")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Current user from the JWT")
    public UserResponse me(Authentication authentication) {
        return service.me(authentication.getName());
    }
}
