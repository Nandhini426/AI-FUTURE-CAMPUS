package com.campusgpt.repository;

import com.campusgpt.entity.GrowthProfile;
import com.campusgpt.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface GrowthProfileRepository extends JpaRepository<GrowthProfile, Long> {
    Optional<GrowthProfile> findByUser(User user);
}
