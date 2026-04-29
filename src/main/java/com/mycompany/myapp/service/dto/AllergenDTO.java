package com.mycompany.myapp.service.dto;

import jakarta.validation.constraints.*;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

/**
 * A DTO for the {@link com.mycompany.myapp.domain.Allergen} entity.
 */
@SuppressWarnings("common-java:DuplicatedBlocks")
public class AllergenDTO implements Serializable {

    private Long id;

    @NotNull
    private String name;

    @NotNull
    private String code;

    private String description;

    private Set<MenuItemDTO> menuItemses = new HashSet<>();

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Set<MenuItemDTO> getMenuItemses() {
        return menuItemses;
    }

    public void setMenuItemses(Set<MenuItemDTO> menuItemses) {
        this.menuItemses = menuItemses;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof AllergenDTO)) {
            return false;
        }

        AllergenDTO allergenDTO = (AllergenDTO) o;
        if (this.id == null) {
            return false;
        }
        return Objects.equals(this.id, allergenDTO.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(this.id);
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "AllergenDTO{" +
            "id=" + getId() +
            ", name='" + getName() + "'" +
            ", code='" + getCode() + "'" +
            ", description='" + getDescription() + "'" +
            ", menuItemses=" + getMenuItemses() +
            "}";
    }
}
