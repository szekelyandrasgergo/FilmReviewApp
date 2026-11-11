package org.filmreview.runner;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.filmreview.model.User;
import org.filmreview.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Order(1)
@Slf4j
public class UserRunner implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            String adminPassword = System.getenv("ADMIN_PASSWORD");

            if (adminPassword == null || adminPassword.isBlank()) {
                log.warn("ADMIN_PASSWORD környezeti változó nincs beállítva. Admin felhasználó nem jön létre!");
                return;
            }

            User admin = User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode(adminPassword))
                    .role("ADMIN")
                    .build();
            userRepository.save(admin);
            log.info("Admin felhasználó sikeresen létrehozva.");
        }
    }
}