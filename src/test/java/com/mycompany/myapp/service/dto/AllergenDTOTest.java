package com.mycompany.myapp.service.dto;

import static org.assertj.core.api.Assertions.assertThat;

import com.mycompany.myapp.web.rest.TestUtil;
import org.junit.jupiter.api.Test;

class AllergenDTOTest {

    @Test
    void dtoEqualsVerifier() throws Exception {
        TestUtil.equalsVerifier(AllergenDTO.class);
        AllergenDTO allergenDTO1 = new AllergenDTO();
        allergenDTO1.setId(1L);
        AllergenDTO allergenDTO2 = new AllergenDTO();
        assertThat(allergenDTO1).isNotEqualTo(allergenDTO2);
        allergenDTO2.setId(allergenDTO1.getId());
        assertThat(allergenDTO1).isEqualTo(allergenDTO2);
        allergenDTO2.setId(2L);
        assertThat(allergenDTO1).isNotEqualTo(allergenDTO2);
        allergenDTO1.setId(null);
        assertThat(allergenDTO1).isNotEqualTo(allergenDTO2);
    }
}
