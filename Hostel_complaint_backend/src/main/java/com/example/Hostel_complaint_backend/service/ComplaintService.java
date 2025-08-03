package com.example.Hostel_complaint_backend.service;

import com.example.Hostel_complaint_backend.model.Complaint;
import com.example.Hostel_complaint_backend.model.User;
import com.example.Hostel_complaint_backend.dto.ComplaintAnalyticDto;
import com.example.Hostel_complaint_backend.repository.UserRepository;
import com.example.Hostel_complaint_backend.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepo;

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private EmailService emailService;



    public Complaint submitComplaint(String email, Complaint complaint) {
        // ✅ Fetch the user using email from Principal
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));

        // ✅ Set user and other defaults
        complaint.setUser(user);
        complaint.setStatus("Pending");
        complaint.setDate(LocalDate.now());

        // ✅ Save complaint
        return complaintRepo.save(complaint);
    }



    public List<Complaint> getComplaintsByStudent(String email) {
        System.out.println("🔍 Fetching complaints for user: " + email);
        List<Complaint> complaints = complaintRepo.findByUser_Email(email);
        System.out.println("📋 Fetched from DB: " + complaints.size() + " complaints");
        return complaints;
    }

    public Page<Complaint> getAllComplaints(Pageable pageable) {
        return complaintRepo.findAll(pageable);
    }






    public void deleteComplaint(Long id) {
        complaintRepo.deleteById(id);
    }

    public Complaint updateComplaint(Long id, Complaint updatedComplaint) {
        Complaint existing = complaintRepo.findById(id).orElseThrow();
        existing.setTitle(updatedComplaint.getTitle());
        existing.setDescription(updatedComplaint.getDescription());
        existing.setCategory(updatedComplaint.getCategory());
        return complaintRepo.save(existing);
    }


    public Complaint markComplaintResolved(Long id) {
        System.out.println("Resolving complaint with ID: " + id);
        Complaint complaint = complaintRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));

        complaint.setStatus("Resolved");
        complaintRepo.save(complaint);

        // Send email
        String userEmail = complaint.getUser().getEmail();
        String subject = "Your Complaint Has Been Resolved";
        String body = "Hello " + complaint.getUser().getUsername() + ",\n\n" +
                "Your complaint titled \"" + complaint.getTitle() + "\" has been marked as resolved.\n\n" +
                "Thank you,\nAdmin Team";
        System.out.println("Preparing to send email to: " + userEmail);
        emailService.sendSimpleMessage(userEmail, subject, body);
        System.out.println("Email sent successfully to: " + userEmail);

        return complaint;  // ✅ return the updated complaint
    }


    public void deleteComplaintById(Long id) {
        if (!complaintRepo.existsById(id)) {
            throw new NoSuchElementException("Complaint not found");
        }
        complaintRepo.deleteById(id);
    }

    public ComplaintAnalyticDto getComplaintAnalytics() {
        long total = complaintRepo.count();
        long pending = complaintRepo.countByStatus("Pending");
        long resolved = complaintRepo.countByStatus("Resolved");

        List<Object[]> categoryCounts = complaintRepo.findCategoryCounts();
        String mostFrequentCategory = categoryCounts.isEmpty() ? "N/A" : (String) categoryCounts.get(0)[0];

        ComplaintAnalyticDto dto = new ComplaintAnalyticDto();
        dto.setTotal(total);
        dto.setPending(pending);
        dto.setResolved(resolved);
        dto.setMostFrequentCategory(mostFrequentCategory);

        return dto;
    }
}

