package com.mycompany.myapp.service;

import com.mycompany.myapp.domain.Allergen;
import com.mycompany.myapp.repository.AllergenRepository;
import com.mycompany.myapp.service.dto.AllergenDTO;
import com.mycompany.myapp.service.mapper.AllergenMapper;
import java.util.LinkedList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Service Implementation for managing {@link com.mycompany.myapp.domain.Allergen}.
 */
@Service
@Transactional
public class AllergenService {

    private static final Logger LOG = LoggerFactory.getLogger(AllergenService.class);

    private final AllergenRepository allergenRepository;

    private final AllergenMapper allergenMapper;

    public AllergenService(AllergenRepository allergenRepository, AllergenMapper allergenMapper) {
        this.allergenRepository = allergenRepository;
        this.allergenMapper = allergenMapper;
    }

    /**
     * Save a allergen.
     *
     * @param allergenDTO the entity to save.
     * @return the persisted entity.
     */
    public AllergenDTO save(AllergenDTO allergenDTO) {
        LOG.debug("Request to save Allergen : {}", allergenDTO);
        Allergen allergen = allergenMapper.toEntity(allergenDTO);
        allergen = allergenRepository.save(allergen);
        return allergenMapper.toDto(allergen);
    }

    /**
     * Update a allergen.
     *
     * @param allergenDTO the entity to save.
     * @return the persisted entity.
     */
    public AllergenDTO update(AllergenDTO allergenDTO) {
        LOG.debug("Request to update Allergen : {}", allergenDTO);
        Allergen allergen = allergenMapper.toEntity(allergenDTO);
        allergen = allergenRepository.save(allergen);
        return allergenMapper.toDto(allergen);
    }

    /**
     * Partially update a allergen.
     *
     * @param allergenDTO the entity to update partially.
     * @return the persisted entity.
     */
    public Optional<AllergenDTO> partialUpdate(AllergenDTO allergenDTO) {
        LOG.debug("Request to partially update Allergen : {}", allergenDTO);

        return allergenRepository
            .findById(allergenDTO.getId())
            .map(existingAllergen -> {
                allergenMapper.partialUpdate(existingAllergen, allergenDTO);

                return existingAllergen;
            })
            .map(allergenRepository::save)
            .map(allergenMapper::toDto);
    }

    /**
     * Get all the allergens.
     *
     * @return the list of entities.
     */
    @Transactional(readOnly = true)
    public List<AllergenDTO> findAll() {
        LOG.debug("Request to get all Allergens");
        return allergenRepository.findAll().stream().map(allergenMapper::toDto).collect(Collectors.toCollection(LinkedList::new));
    }

    /**
     * Get one allergen by id.
     *
     * @param id the id of the entity.
     * @return the entity.
     */
    @Transactional(readOnly = true)
    public Optional<AllergenDTO> findOne(Long id) {
        LOG.debug("Request to get Allergen : {}", id);
        return allergenRepository.findById(id).map(allergenMapper::toDto);
    }

    /**
     * Delete the allergen by id.
     *
     * @param id the id of the entity.
     */
    public void delete(Long id) {
        LOG.debug("Request to delete Allergen : {}", id);
        allergenRepository.deleteById(id);
    }
}
