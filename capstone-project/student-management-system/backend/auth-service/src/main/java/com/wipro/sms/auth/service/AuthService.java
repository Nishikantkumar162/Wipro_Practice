package com.wipro.sms.auth.service;

import com.wipro.sms.auth.dto.AuthDtos.*;
import com.wipro.sms.auth.exception.DuplicateResourceException;
import com.wipro.sms.auth.exception.ResourceNotFoundException;
import com.wipro.sms.auth.model.User;
import com.wipro.sms.auth.repository.UserRepository;
import com.wipro.sms.auth.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AuthService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository repository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public AuthResponse register(RegisterRequest req) {
        if (repository.existsByUsername(req.username())) throw new DuplicateResourceException(
            "Username already taken: " + req.username()
        );
        if (repository.existsByEmail(req.email())) throw new DuplicateResourceException(
            "Email already registered: " + req.email()
        );
        User user = new User(req.username(), req.email(), passwordEncoder.encode(req.password()), req.role());
        repository.save(user);
        return toResponse(user);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest req) {
        User user = repository
            .findByUsername(req.username())
            .orElseThrow(() -> new IllegalArgumentException("Invalid username or password"));
        if (!passwordEncoder.matches(req.password(), user.getPassword())) throw new IllegalArgumentException(
            "Invalid username or password"
        );
        return toResponse(user);
    }

    @Transactional(readOnly = true)
    public UserResponse me(String username) {
        User user = repository
            .findByUsername(username)
            .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
        return new UserResponse(user.getId(), user.getUsername(), user.getEmail(), user.getRole());
    }

    private AuthResponse toResponse(User user) {
        return new AuthResponse(
            jwtService.generateToken(user),
            "Bearer",
            user.getUsername(),
            user.getEmail(),
            user.getRole()
        );
    }
}
