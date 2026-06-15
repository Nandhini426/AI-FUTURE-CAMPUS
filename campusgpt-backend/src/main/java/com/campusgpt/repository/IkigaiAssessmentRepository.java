package com.campusgpt.repository;

import com.campusgpt.entity.IkigaiAssessment;
import com.campusgpt.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IkigaiAssessmentRepository extends JpaRepository<IkigaiAssessment, Long> {
    List<IkigaiAssessment> findByUserOrderByCreatedAtDesc(User user);
}
