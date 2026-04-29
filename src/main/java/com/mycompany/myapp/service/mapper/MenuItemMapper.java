package com.mycompany.myapp.service.mapper;

import com.mycompany.myapp.domain.Allergen;
import com.mycompany.myapp.domain.Category;
import com.mycompany.myapp.domain.MenuItem;
import com.mycompany.myapp.service.dto.AllergenDTO;
import com.mycompany.myapp.service.dto.CategoryDTO;
import com.mycompany.myapp.service.dto.MenuItemDTO;
import java.util.Set;
import java.util.stream.Collectors;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link MenuItem} and its DTO {@link MenuItemDTO}.
 */
@Mapper(componentModel = "spring")
public interface MenuItemMapper extends EntityMapper<MenuItemDTO, MenuItem> {
    @Mapping(target = "category", source = "category", qualifiedByName = "categoryName")
    @Mapping(target = "allergenses", source = "allergenses", qualifiedByName = "allergenNameSet")
    MenuItemDTO toDto(MenuItem s);

    @Mapping(target = "removeAllergens", ignore = true)
    MenuItem toEntity(MenuItemDTO menuItemDTO);

    @Named("categoryName")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    @Mapping(target = "name", source = "name")
    CategoryDTO toDtoCategoryName(Category category);

    @Named("allergenName")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    @Mapping(target = "name", source = "name")
    AllergenDTO toDtoAllergenName(Allergen allergen);

    @Named("allergenNameSet")
    default Set<AllergenDTO> toDtoAllergenNameSet(Set<Allergen> allergen) {
        return allergen.stream().map(this::toDtoAllergenName).collect(Collectors.toSet());
    }
}
