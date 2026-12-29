package com.wipro.sms.auth.dto;

import com.wipro.sms.auth.model.Role;
import jakarta.validation.constraints.*;

public final class AuthDtos {

    private AuthDtos() {}

    public record RegisterRequest(
        @NotBlank String username,
        @NotBlank @Email String email,
        @NotBlank @Size(min = 6, message = "password must be at least 6 characters") String password,
        @NotNull Role role
    ) {}

    public record LoginRequest(@NotBlank String username, @NotBlank String password) {}

    public record AuthResponse(String token, String tokenType, String username, String email, Role role) {}

    public record UserResponse(Long id, String username, String email, Role role) {}
}
