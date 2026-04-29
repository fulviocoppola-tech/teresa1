package com.mycompany.myapp.domain;

import static com.mycompany.myapp.domain.AllergenTestSamples.*;
import static com.mycompany.myapp.domain.MenuItemTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.mycompany.myapp.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class AllergenTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(Allergen.class);
        Allergen allergen1 = getAllergenSample1();
        Allergen allergen2 = new Allergen();
        assertThat(allergen1).isNotEqualTo(allergen2);

        allergen2.setId(allergen1.getId());
        assertThat(allergen1).isEqualTo(allergen2);

        allergen2 = getAllergenSample2();
        assertThat(allergen1).isNotEqualTo(allergen2);
    }

    @Test
    void menuItemsTest() {
        Allergen allergen = getAllergenRandomSampleGenerator();
        MenuItem menuItemBack = getMenuItemRandomSampleGenerator();

        allergen.addMenuItems(menuItemBack);
        assertThat(allergen.getMenuItemses()).containsOnly(menuItemBack);
        assertThat(menuItemBack.getAllergenses()).containsOnly(allergen);

        allergen.removeMenuItems(menuItemBack);
        assertThat(allergen.getMenuItemses()).doesNotContain(menuItemBack);
        assertThat(menuItemBack.getAllergenses()).doesNotContain(allergen);

        allergen.menuItemses(new HashSet<>(Set.of(menuItemBack)));
        assertThat(allergen.getMenuItemses()).containsOnly(menuItemBack);
        assertThat(menuItemBack.getAllergenses()).containsOnly(allergen);

        allergen.setMenuItemses(new HashSet<>());
        assertThat(allergen.getMenuItemses()).doesNotContain(menuItemBack);
        assertThat(menuItemBack.getAllergenses()).doesNotContain(allergen);
    }
}
