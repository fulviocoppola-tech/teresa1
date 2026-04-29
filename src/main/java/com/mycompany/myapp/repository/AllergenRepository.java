package com.mycompany.myapp.repository;

import com.mycompany.myapp.domain.Allergen;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository for the Allergen entity.
 */
@SuppressWarnings("unused")
@Repository
public interface AllergenRepository extends JpaRepository<Allergen, Long> {}
