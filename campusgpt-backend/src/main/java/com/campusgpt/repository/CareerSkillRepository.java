package com.campusgpt.repository;

import com.campusgpt.entity.CareerSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CareerSkillRepository extends JpaRepository<CareerSkill, Long> {
    Optional<CareerSkill> findByCareerNameIgnoreCase(String careerName);
}
