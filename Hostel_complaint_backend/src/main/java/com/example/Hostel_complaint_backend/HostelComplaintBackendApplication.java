package com.example.Hostel_complaint_backend;

import com.example.Hostel_complaint_backend.model.Role;
import com.example.Hostel_complaint_backend.model.User;
import com.example.Hostel_complaint_backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class HostelComplaintBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(HostelComplaintBackendApplication.class, args);
		System.out.println("Project has started");
	}

	@Bean
	public CommandLineRunner createAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		return args -> {
			String adminEmail = "admin@hostel.com";
			String adminUsername = "admin";
			String adminPassword = "1234"; // ⚠️ In production, use env variable or secrets manager

			if (!userRepository.existsByEmail(adminEmail)) {
				User admin = new User();
				admin.setEmail(adminEmail);
				admin.setUsername(adminUsername);
				admin.setPassword(passwordEncoder.encode(adminPassword));
				admin.setRole(Role.ADMIN);

				userRepository.save(admin);
				System.out.println("✅ Admin user created: " + adminEmail);
			} else {
				System.out.println("ℹ️ Admin already exists with email: " + adminEmail);
			}
		};
	}

}

