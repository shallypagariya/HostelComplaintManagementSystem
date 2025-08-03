package com.example.Hostel_complaint_backend.repository;

import com.example.Hostel_complaint_backend.model.Complaint;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint,Long> {


     // ✅ This is correct
     Page<Complaint> findAll(Pageable pageable);
    List<Complaint> findByUser_Email(String email);

    long countByStatus(String status);

    // For most frequent category
    @Query("SELECT c.category, COUNT(c) AS cnt FROM Complaint c GROUP BY c.category ORDER BY cnt DESC")
    List<Object[]> findCategoryCounts();

}
