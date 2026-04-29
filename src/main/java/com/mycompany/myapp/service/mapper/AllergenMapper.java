package com.mycompany.myapp.service.mapper;

import com.mycompany.myapp.domain.Allergen;
import com.mycompany.myapp.domain.MenuItem;
import com.mycompany.myapp.service.dto.AllergenDTO;
import com.mycompany.myapp.service.dto.MenuItemDTO;
import java.util.Set;
import java.util.stream.Collectors;
import org.mapstruct.*;

/**
 * Mapper for the entity {@link Allergen} and its DTO {@link AllergenDTO}.
 */
@Mapper(componentModel = "spring")
public interface AllergenMapper extends EntityMapper<AllergenDTO, Allergen> {
    @Mapping(target = "menuItemses", source = "menuItemses", qualifiedByName = "menuItemIdSet")
    AllergenDTO toDto(Allergen s);

    @Mapping(target = "menuItemses", ignore = true)
    @Mapping(target = "removeMenuItems", ignore = true)
    Allergen toEntity(AllergenDTO allergenDTO);

    @Named("menuItemId")
    @BeanMapping(ignoreByDefault = true)
    @Mapping(target = "id", source = "id")
    MenuItemDTO toDtoMenuItemId(MenuItem menuItem);

    @Named("menuItemIdSet")
    default Set<MenuItemDTO> toDtoMenuItemIdSet(Set<MenuItem> menuItem) {
        return menuItem.stream().map(this::toDtoMenuItemId).collect(Collectors.toSet());
    }
}
