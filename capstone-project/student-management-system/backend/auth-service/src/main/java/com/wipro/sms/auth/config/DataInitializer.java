package com.wipro.sms.auth.config;

import com.wipro.sms.auth.model.Role;
import com.wipro.sms.auth.model.User;
import com.wipro.sms.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

/** Seeds demo accounts (passwords BCrypt-encoded at runtime) if they do not exist yet. */
@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner seedUsers(UserRepository repository, PasswordEncoder encoder) {
        return args -> {
            createIfAbsent(repository, encoder, "admin", "admin@sms.local", "admin123", Role.ADMIN);
            createIfAbsent(repository, encoder, "faculty", "faculty@sms.local", "faculty123", Role.FACULTY);
            createIfAbsent(repository, encoder, "student", "student@sms.local", "student123", Role.STUDENT);
        };
    }

    private void createIfAbsent(UserRepository repo, PasswordEncoder encoder, String u, String e, String p, Role r) {
        if (!repo.existsByUsername(u)) repo.save(new User(u, e, encoder.encode(p), r));
    }
}
