package com.wipro.sms.auth.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import com.wipro.sms.auth.dto.AuthDtos.*;
import com.wipro.sms.auth.exception.DuplicateResourceException;
import com.wipro.sms.auth.model.Role;
import com.wipro.sms.auth.model.User;
import com.wipro.sms.auth.repository.UserRepository;
import com.wipro.sms.auth.security.JwtService;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    UserRepository repository;

    @Mock
    PasswordEncoder passwordEncoder;

    @Mock
    JwtService jwtService;

    AuthService service;

    @BeforeEach
    void setUp() {
        service = new AuthService(repository, passwordEncoder, jwtService);
    }

    @Test
    void registerEncodesPasswordAndReturnsToken() {
        when(repository.existsByUsername("alice")).thenReturn(false);
        when(repository.existsByEmail("alice@sms.local")).thenReturn(false);
        when(passwordEncoder.encode("secret123")).thenReturn("hashed");
        when(jwtService.generateToken(any(User.class))).thenReturn("jwt-token");
        AuthResponse res = service.register(new RegisterRequest("alice", "alice@sms.local", "secret123", Role.STUDENT));
        assertEquals("jwt-token", res.token());
        assertEquals(Role.STUDENT, res.role());
        verify(repository).save(argThat(u -> "hashed".equals(u.getPassword())));
    }

    @Test
    void registerRejectsDuplicateUsername() {
        when(repository.existsByUsername("admin")).thenReturn(true);
        assertThrows(DuplicateResourceException.class, () ->
            service.register(new RegisterRequest("admin", "a@sms.local", "secret123", Role.ADMIN))
        );
    }

    @Test
    void loginReturnsTokenForCorrectPassword() {
        User user = new User("admin", "admin@sms.local", "hashed", Role.ADMIN);
        when(repository.findByUsername("admin")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("admin123", "hashed")).thenReturn(true);
        when(jwtService.generateToken(user)).thenReturn("jwt-token");
        assertEquals("jwt-token", service.login(new LoginRequest("admin", "admin123")).token());
    }

    @Test
    void loginRejectsWrongPassword() {
        User user = new User("admin", "admin@sms.local", "hashed", Role.ADMIN);
        when(repository.findByUsername("admin")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("wrong", "hashed")).thenReturn(false);
        assertThrows(IllegalArgumentException.class, () -> service.login(new LoginRequest("admin", "wrong")));
    }
}
