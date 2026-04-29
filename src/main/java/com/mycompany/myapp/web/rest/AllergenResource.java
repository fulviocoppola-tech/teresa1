package com.mycompany.myapp.web.rest;

import com.mycompany.myapp.repository.AllergenRepository;
import com.mycompany.myapp.service.AllergenService;
import com.mycompany.myapp.service.dto.AllergenDTO;
import com.mycompany.myapp.web.rest.errors.BadRequestAlertException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link com.mycompany.myapp.domain.Allergen}.
 */
@RestController
@RequestMapping("/api/allergens")
public class AllergenResource {

    private static final Logger LOG = LoggerFactory.getLogger(AllergenResource.class);

    private static final String ENTITY_NAME = "allergen";

    @Value("${jhipster.clientApp.name:jhipsterSampleApplication}")
    private String applicationName;

    private final AllergenService allergenService;

    private final AllergenRepository allergenRepository;

    public AllergenResource(AllergenService allergenService, AllergenRepository allergenRepository) {
        this.allergenService = allergenService;
        this.allergenRepository = allergenRepository;
    }

    /**
     * {@code POST  /allergens} : Create a new allergen.
     *
     * @param allergenDTO the allergenDTO to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new allergenDTO, or with status {@code 400 (Bad Request)} if the allergen has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<AllergenDTO> createAllergen(@Valid @RequestBody AllergenDTO allergenDTO) throws URISyntaxException {
        LOG.debug("REST request to save Allergen : {}", allergenDTO);
        if (allergenDTO.getId() != null) {
            throw new BadRequestAlertException("A new allergen cannot already have an ID", ENTITY_NAME, "idexists");
        }
        allergenDTO = allergenService.save(allergenDTO);
        return ResponseEntity.created(new URI("/api/allergens/" + allergenDTO.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, false, ENTITY_NAME, allergenDTO.getId().toString()))
            .body(allergenDTO);
    }

    /**
     * {@code PUT  /allergens/:id} : Updates an existing allergen.
     *
     * @param id the id of the allergenDTO to save.
     * @param allergenDTO the allergenDTO to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated allergenDTO,
     * or with status {@code 400 (Bad Request)} if the allergenDTO is not valid,
     * or with status {@code 500 (Internal Server Error)} if the allergenDTO couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<AllergenDTO> updateAllergen(
        @PathVariable(value = "id", required = false) final Long id,
        @Valid @RequestBody AllergenDTO allergenDTO
    ) throws URISyntaxException {
        LOG.debug("REST request to update Allergen : {}, {}", id, allergenDTO);
        if (allergenDTO.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, allergenDTO.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!allergenRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        allergenDTO = allergenService.update(allergenDTO);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, allergenDTO.getId().toString()))
            .body(allergenDTO);
    }

    /**
     * {@code PATCH  /allergens/:id} : Partial updates given fields of an existing allergen, field will ignore if it is null
     *
     * @param id the id of the allergenDTO to save.
     * @param allergenDTO the allergenDTO to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated allergenDTO,
     * or with status {@code 400 (Bad Request)} if the allergenDTO is not valid,
     * or with status {@code 404 (Not Found)} if the allergenDTO is not found,
     * or with status {@code 500 (Internal Server Error)} if the allergenDTO couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<AllergenDTO> partialUpdateAllergen(
        @PathVariable(value = "id", required = false) final Long id,
        @NotNull @RequestBody AllergenDTO allergenDTO
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update Allergen partially : {}, {}", id, allergenDTO);
        if (allergenDTO.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, allergenDTO.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!allergenRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<AllergenDTO> result = allergenService.partialUpdate(allergenDTO);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, false, ENTITY_NAME, allergenDTO.getId().toString())
        );
    }

    /**
     * {@code GET  /allergens} : get all the Allergens.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of Allergens in body.
     */
    @GetMapping("")
    public List<AllergenDTO> getAllAllergens() {
        LOG.debug("REST request to get all Allergens");
        return allergenService.findAll();
    }

    /**
     * {@code GET  /allergens/:id} : get the "id" allergen.
     *
     * @param id the id of the allergenDTO to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the allergenDTO, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<AllergenDTO> getAllergen(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Allergen : {}", id);
        Optional<AllergenDTO> allergenDTO = allergenService.findOne(id);
        return ResponseUtil.wrapOrNotFound(allergenDTO);
    }

    /**
     * {@code DELETE  /allergens/:id} : delete the "id" allergen.
     *
     * @param id the id of the allergenDTO to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAllergen(@PathVariable("id") Long id) {
        LOG.debug("REST request to delete Allergen : {}", id);
        allergenService.delete(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, false, ENTITY_NAME, id.toString()))
            .build();
    }
}
