package com.example.Hostel_complaint_backend.controller;

import com.example.Hostel_complaint_backend.dto.ComplaintAnalyticDto;
import com.example.Hostel_complaint_backend.model.Complaint;
import com.example.Hostel_complaint_backend.repository.ComplaintRepository;
import com.example.Hostel_complaint_backend.service.ComplaintService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintService complaintService;
    @Autowired
    private ComplaintRepository complaintRepository;

    // 🧑‍🎓 Student: Submit a complaint
    @PostMapping
    public ResponseEntity<Complaint> createComplaint(@RequestBody Complaint complaint, Principal principal) {
        return ResponseEntity.ok(complaintService.submitComplaint(principal.getName(), complaint));
    }

    // 🧑‍🎓 Student: Get own complaints
    @GetMapping
    public ResponseEntity<List<Complaint>> getMyComplaints(Principal principal) {
        String username = principal.getName();
        System.out.println("🔐 Authenticated username: " + username);

        List<Complaint> complaints = complaintService.getComplaintsByStudent(username);
        System.out.println("📦 Complaints returned: " + complaints.size());
        return ResponseEntity.ok(complaints);
    }

    // 🧑‍🎓 Student: Update a complaint
    @PutMapping("/{id}")
    public ResponseEntity<Complaint> updateComplaint(@PathVariable Long id, @RequestBody Complaint complaint) {
        return ResponseEntity.ok(complaintService.updateComplaint(id, complaint));
    }

    // 🧑‍🎓 Student: Delete a complaint
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteComplaint(@PathVariable Long id) {
        complaintService.deleteComplaint(id);
        return ResponseEntity.ok().build();
    }

    // ✅ 👨‍💼 Admin: Get all complaints (new endpoint for /all-complaints route)
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/all")
    public ResponseEntity<Map<String, Object>> getAllComplaints(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "6") int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("date").descending());
        Page<Complaint> pageComplaints = complaintRepository.findAll(pageable);

        Map<String, Object> response = new HashMap<>();
        response.put("data", pageComplaints.getContent());
        response.put("currentPage", pageComplaints.getNumber());
        response.put("totalItems", pageComplaints.getTotalElements());
        response.put("totalPages", pageComplaints.getTotalPages());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/resolve")
    public ResponseEntity<?> resolveComplaint(@PathVariable Long id) {
        try {
            Complaint resolved = complaintService.markComplaintResolved(id);
            return ResponseEntity.ok().body(Map.of(
                    "message", "Complaint marked as resolved",
                    "complaint", resolved
            ));
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Complaint not found");
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/admin/{id}")
    public ResponseEntity<?> deleteComplaintByAdmin(@PathVariable Long id) {
        try {
            complaintService.deleteComplaintById(id);
            return ResponseEntity.ok().body(Map.of("message", "Complaint deleted successfully"));
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/analytics")
    public ComplaintAnalyticDto getComplaintAnalytics() {
        return complaintService.getComplaintAnalytics();
    }


}