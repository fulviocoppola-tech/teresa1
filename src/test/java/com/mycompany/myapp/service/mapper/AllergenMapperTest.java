package com.mycompany.myapp.service.mapper;

import static com.mycompany.myapp.domain.AllergenAsserts.*;
import static com.mycompany.myapp.domain.AllergenTestSamples.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class AllergenMapperTest {

    private AllergenMapper allergenMapper;

    @BeforeEach
    void setUp() {
        allergenMapper = new AllergenMapperImpl();
    }

    @Test
    void shouldConvertToDtoAndBack() {
        var expected = getAllergenSample1();
        var actual = allergenMapper.toEntity(allergenMapper.toDto(expected));
        assertAllergenAllPropertiesEquals(expected, actual);
    }
}
