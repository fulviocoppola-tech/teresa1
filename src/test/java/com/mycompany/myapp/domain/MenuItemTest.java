package com.mycompany.myapp.domain;

import static com.mycompany.myapp.domain.AllergenTestSamples.*;
import static com.mycompany.myapp.domain.CategoryTestSamples.*;
import static com.mycompany.myapp.domain.MenuItemTestSamples.*;
import static org.assertj.core.api.Assertions.assertThat;

import com.mycompany.myapp.web.rest.TestUtil;
import java.util.HashSet;
import java.util.Set;
import org.junit.jupiter.api.Test;

class MenuItemTest {

    @Test
    void equalsVerifier() throws Exception {
        TestUtil.equalsVerifier(MenuItem.class);
        MenuItem menuItem1 = getMenuItemSample1();
        MenuItem menuItem2 = new MenuItem();
        assertThat(menuItem1).isNotEqualTo(menuItem2);

        menuItem2.setId(menuItem1.getId());
        assertThat(menuItem1).isEqualTo(menuItem2);

        menuItem2 = getMenuItemSample2();
        assertThat(menuItem1).isNotEqualTo(menuItem2);
    }

    @Test
    void categoryTest() {
        MenuItem menuItem = getMenuItemRandomSampleGenerator();
        Category categoryBack = getCategoryRandomSampleGenerator();

        menuItem.setCategory(categoryBack);
        assertThat(menuItem.getCategory()).isEqualTo(categoryBack);

        menuItem.category(null);
        assertThat(menuItem.getCategory()).isNull();
    }

    @Test
    void allergensTest() {
        MenuItem menuItem = getMenuItemRandomSampleGenerator();
        Allergen allergenBack = getAllergenRandomSampleGenerator();

        menuItem.addAllergens(allergenBack);
        assertThat(menuItem.getAllergenses()).containsOnly(allergenBack);

        menuItem.removeAllergens(allergenBack);
        assertThat(menuItem.getAllergenses()).doesNotContain(allergenBack);

        menuItem.allergenses(new HashSet<>(Set.of(allergenBack)));
        assertThat(menuItem.getAllergenses()).containsOnly(allergenBack);

        menuItem.setAllergenses(new HashSet<>());
        assertThat(menuItem.getAllergenses()).doesNotContain(allergenBack);
    }
}
