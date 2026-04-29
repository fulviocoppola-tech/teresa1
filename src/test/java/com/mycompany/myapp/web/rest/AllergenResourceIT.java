package com.mycompany.myapp.web.rest;

import static com.mycompany.myapp.domain.AllergenAsserts.*;
import static com.mycompany.myapp.web.rest.TestUtil.createUpdateProxyForBean;
import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.mycompany.myapp.IntegrationTest;
import com.mycompany.myapp.domain.Allergen;
import com.mycompany.myapp.repository.AllergenRepository;
import com.mycompany.myapp.service.dto.AllergenDTO;
import com.mycompany.myapp.service.mapper.AllergenMapper;
import jakarta.persistence.EntityManager;
import java.util.Random;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/**
 * Integration tests for the {@link AllergenResource} REST controller.
 */
@IntegrationTest
@AutoConfigureMockMvc
@WithMockUser
class AllergenResourceIT {

    private static final String DEFAULT_NAME = "AAAAAAAAAA";
    private static final String UPDATED_NAME = "BBBBBBBBBB";

    private static final String DEFAULT_CODE = "AAAAAAAAAA";
    private static final String UPDATED_CODE = "BBBBBBBBBB";

    private static final String DEFAULT_DESCRIPTION = "AAAAAAAAAA";
    private static final String UPDATED_DESCRIPTION = "BBBBBBBBBB";

    private static final String ENTITY_API_URL = "/api/allergens";
    private static final String ENTITY_API_URL_ID = ENTITY_API_URL + "/{id}";

    private static Random random = new Random();
    private static AtomicLong longCount = new AtomicLong(random.nextInt() + (2L * Integer.MAX_VALUE));

    @Autowired
    private ObjectMapper om;

    @Autowired
    private AllergenRepository allergenRepository;

    @Autowired
    private AllergenMapper allergenMapper;

    @Autowired
    private EntityManager em;

    @Autowired
    private MockMvc restAllergenMockMvc;

    private Allergen allergen;

    private Allergen insertedAllergen;

    /**
     * Create an entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Allergen createEntity() {
        return new Allergen().name(DEFAULT_NAME).code(DEFAULT_CODE).description(DEFAULT_DESCRIPTION);
    }

    /**
     * Create an updated entity for this test.
     *
     * This is a static method, as tests for other entities might also need it,
     * if they test an entity which requires the current entity.
     */
    public static Allergen createUpdatedEntity() {
        return new Allergen().name(UPDATED_NAME).code(UPDATED_CODE).description(UPDATED_DESCRIPTION);
    }

    @BeforeEach
    void initTest() {
        allergen = createEntity();
    }

    @AfterEach
    void cleanup() {
        if (insertedAllergen != null) {
            allergenRepository.delete(insertedAllergen);
            insertedAllergen = null;
        }
    }

    @Test
    @Transactional
    void createAllergen() throws Exception {
        long databaseSizeBeforeCreate = getRepositoryCount();
        // Create the Allergen
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);
        var returnedAllergenDTO = om.readValue(
            restAllergenMockMvc
                .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(allergenDTO)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString(),
            AllergenDTO.class
        );

        // Validate the Allergen in the database
        assertIncrementedRepositoryCount(databaseSizeBeforeCreate);
        var returnedAllergen = allergenMapper.toEntity(returnedAllergenDTO);
        assertAllergenUpdatableFieldsEquals(returnedAllergen, getPersistedAllergen(returnedAllergen));

        insertedAllergen = returnedAllergen;
    }

    @Test
    @Transactional
    void createAllergenWithExistingId() throws Exception {
        // Create the Allergen with an existing ID
        allergen.setId(1L);
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        long databaseSizeBeforeCreate = getRepositoryCount();

        // An entity with an existing ID cannot be created, so this API call must fail
        restAllergenMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(allergenDTO)))
            .andExpect(status().isBadRequest());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeCreate);
    }

    @Test
    @Transactional
    void checkNameIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        allergen.setName(null);

        // Create the Allergen, which fails.
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        restAllergenMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(allergenDTO)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void checkCodeIsRequired() throws Exception {
        long databaseSizeBeforeTest = getRepositoryCount();
        // set the field null
        allergen.setCode(null);

        // Create the Allergen, which fails.
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        restAllergenMockMvc
            .perform(post(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(allergenDTO)))
            .andExpect(status().isBadRequest());

        assertSameRepositoryCount(databaseSizeBeforeTest);
    }

    @Test
    @Transactional
    void getAllAllergens() throws Exception {
        // Initialize the database
        insertedAllergen = allergenRepository.saveAndFlush(allergen);

        // Get all the allergenList
        restAllergenMockMvc
            .perform(get(ENTITY_API_URL + "?sort=id,desc"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.[*].id").value(hasItem(allergen.getId().intValue())))
            .andExpect(jsonPath("$.[*].name").value(hasItem(DEFAULT_NAME)))
            .andExpect(jsonPath("$.[*].code").value(hasItem(DEFAULT_CODE)))
            .andExpect(jsonPath("$.[*].description").value(hasItem(DEFAULT_DESCRIPTION)));
    }

    @Test
    @Transactional
    void getAllergen() throws Exception {
        // Initialize the database
        insertedAllergen = allergenRepository.saveAndFlush(allergen);

        // Get the allergen
        restAllergenMockMvc
            .perform(get(ENTITY_API_URL_ID, allergen.getId()))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_JSON_VALUE))
            .andExpect(jsonPath("$.id").value(allergen.getId().intValue()))
            .andExpect(jsonPath("$.name").value(DEFAULT_NAME))
            .andExpect(jsonPath("$.code").value(DEFAULT_CODE))
            .andExpect(jsonPath("$.description").value(DEFAULT_DESCRIPTION));
    }

    @Test
    @Transactional
    void getNonExistingAllergen() throws Exception {
        // Get the allergen
        restAllergenMockMvc.perform(get(ENTITY_API_URL_ID, Long.MAX_VALUE)).andExpect(status().isNotFound());
    }

    @Test
    @Transactional
    void putExistingAllergen() throws Exception {
        // Initialize the database
        insertedAllergen = allergenRepository.saveAndFlush(allergen);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the allergen
        Allergen updatedAllergen = allergenRepository.findById(allergen.getId()).orElseThrow();
        // Disconnect from session so that the updates on updatedAllergen are not directly saved in db
        em.detach(updatedAllergen);
        updatedAllergen.name(UPDATED_NAME).code(UPDATED_CODE).description(UPDATED_DESCRIPTION);
        AllergenDTO allergenDTO = allergenMapper.toDto(updatedAllergen);

        restAllergenMockMvc
            .perform(
                put(ENTITY_API_URL_ID, allergenDTO.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(allergenDTO))
            )
            .andExpect(status().isOk());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertPersistedAllergenToMatchAllProperties(updatedAllergen);
    }

    @Test
    @Transactional
    void putNonExistingAllergen() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        allergen.setId(longCount.incrementAndGet());

        // Create the Allergen
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAllergenMockMvc
            .perform(
                put(ENTITY_API_URL_ID, allergenDTO.getId())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(allergenDTO))
            )
            .andExpect(status().isBadRequest());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithIdMismatchAllergen() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        allergen.setId(longCount.incrementAndGet());

        // Create the Allergen
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAllergenMockMvc
            .perform(
                put(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(om.writeValueAsBytes(allergenDTO))
            )
            .andExpect(status().isBadRequest());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void putWithMissingIdPathParamAllergen() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        allergen.setId(longCount.incrementAndGet());

        // Create the Allergen
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAllergenMockMvc
            .perform(put(ENTITY_API_URL).contentType(MediaType.APPLICATION_JSON).content(om.writeValueAsBytes(allergenDTO)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void partialUpdateAllergenWithPatch() throws Exception {
        // Initialize the database
        insertedAllergen = allergenRepository.saveAndFlush(allergen);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the allergen using partial update
        Allergen partialUpdatedAllergen = new Allergen();
        partialUpdatedAllergen.setId(allergen.getId());

        partialUpdatedAllergen.code(UPDATED_CODE).description(UPDATED_DESCRIPTION);

        restAllergenMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAllergen.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAllergen))
            )
            .andExpect(status().isOk());

        // Validate the Allergen in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAllergenUpdatableFieldsEquals(createUpdateProxyForBean(partialUpdatedAllergen, allergen), getPersistedAllergen(allergen));
    }

    @Test
    @Transactional
    void fullUpdateAllergenWithPatch() throws Exception {
        // Initialize the database
        insertedAllergen = allergenRepository.saveAndFlush(allergen);

        long databaseSizeBeforeUpdate = getRepositoryCount();

        // Update the allergen using partial update
        Allergen partialUpdatedAllergen = new Allergen();
        partialUpdatedAllergen.setId(allergen.getId());

        partialUpdatedAllergen.name(UPDATED_NAME).code(UPDATED_CODE).description(UPDATED_DESCRIPTION);

        restAllergenMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, partialUpdatedAllergen.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(partialUpdatedAllergen))
            )
            .andExpect(status().isOk());

        // Validate the Allergen in the database

        assertSameRepositoryCount(databaseSizeBeforeUpdate);
        assertAllergenUpdatableFieldsEquals(partialUpdatedAllergen, getPersistedAllergen(partialUpdatedAllergen));
    }

    @Test
    @Transactional
    void patchNonExistingAllergen() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        allergen.setId(longCount.incrementAndGet());

        // Create the Allergen
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        // If the entity doesn't have an ID, it will throw BadRequestAlertException
        restAllergenMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, allergenDTO.getId())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(allergenDTO))
            )
            .andExpect(status().isBadRequest());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithIdMismatchAllergen() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        allergen.setId(longCount.incrementAndGet());

        // Create the Allergen
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAllergenMockMvc
            .perform(
                patch(ENTITY_API_URL_ID, longCount.incrementAndGet())
                    .contentType("application/merge-patch+json")
                    .content(om.writeValueAsBytes(allergenDTO))
            )
            .andExpect(status().isBadRequest());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void patchWithMissingIdPathParamAllergen() throws Exception {
        long databaseSizeBeforeUpdate = getRepositoryCount();
        allergen.setId(longCount.incrementAndGet());

        // Create the Allergen
        AllergenDTO allergenDTO = allergenMapper.toDto(allergen);

        // If url ID doesn't match entity ID, it will throw BadRequestAlertException
        restAllergenMockMvc
            .perform(patch(ENTITY_API_URL).contentType("application/merge-patch+json").content(om.writeValueAsBytes(allergenDTO)))
            .andExpect(status().isMethodNotAllowed());

        // Validate the Allergen in the database
        assertSameRepositoryCount(databaseSizeBeforeUpdate);
    }

    @Test
    @Transactional
    void deleteAllergen() throws Exception {
        // Initialize the database
        insertedAllergen = allergenRepository.saveAndFlush(allergen);

        long databaseSizeBeforeDelete = getRepositoryCount();

        // Delete the allergen
        restAllergenMockMvc
            .perform(delete(ENTITY_API_URL_ID, allergen.getId()).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNoContent());

        // Validate the database contains one less item
        assertDecrementedRepositoryCount(databaseSizeBeforeDelete);
    }

    protected long getRepositoryCount() {
        return allergenRepository.count();
    }

    protected void assertIncrementedRepositoryCount(long countBefore) {
        assertThat(countBefore + 1).isEqualTo(getRepositoryCount());
    }

    protected void assertDecrementedRepositoryCount(long countBefore) {
        assertThat(countBefore - 1).isEqualTo(getRepositoryCount());
    }

    protected void assertSameRepositoryCount(long countBefore) {
        assertThat(countBefore).isEqualTo(getRepositoryCount());
    }

    protected Allergen getPersistedAllergen(Allergen allergen) {
        return allergenRepository.findById(allergen.getId()).orElseThrow();
    }

    protected void assertPersistedAllergenToMatchAllProperties(Allergen expectedAllergen) {
        assertAllergenAllPropertiesEquals(expectedAllergen, getPersistedAllergen(expectedAllergen));
    }

    protected void assertPersistedAllergenToMatchUpdatableProperties(Allergen expectedAllergen) {
        assertAllergenAllUpdatablePropertiesEquals(expectedAllergen, getPersistedAllergen(expectedAllergen));
    }
}
