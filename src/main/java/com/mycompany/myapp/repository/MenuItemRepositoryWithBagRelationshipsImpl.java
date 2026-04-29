package com.mycompany.myapp.repository;

import com.mycompany.myapp.domain.MenuItem;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;

/**
 * Utility repository to load bag relationships based on https://vladmihalcea.com/hibernate-multiplebagfetchexception/
 */
public class MenuItemRepositoryWithBagRelationshipsImpl implements MenuItemRepositoryWithBagRelationships {

    private static final String ID_PARAMETER = "id";
    private static final String MENUITEMS_PARAMETER = "menuItems";

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public Optional<MenuItem> fetchBagRelationships(Optional<MenuItem> menuItem) {
        return menuItem.map(this::fetchAllergenses);
    }

    @Override
    public Page<MenuItem> fetchBagRelationships(Page<MenuItem> menuItems) {
        return new PageImpl<>(fetchBagRelationships(menuItems.getContent()), menuItems.getPageable(), menuItems.getTotalElements());
    }

    @Override
    public List<MenuItem> fetchBagRelationships(List<MenuItem> menuItems) {
        return Optional.of(menuItems).map(this::fetchAllergenses).orElse(Collections.emptyList());
    }

    MenuItem fetchAllergenses(MenuItem result) {
        return entityManager
            .createQuery(
                "select menuItem from MenuItem menuItem left join fetch menuItem.allergenses where menuItem.id = :id",
                MenuItem.class
            )
            .setParameter(ID_PARAMETER, result.getId())
            .getSingleResult();
    }

    List<MenuItem> fetchAllergenses(List<MenuItem> menuItems) {
        HashMap<Object, Integer> order = new HashMap<>();
        IntStream.range(0, menuItems.size()).forEach(index -> order.put(menuItems.get(index).getId(), index));
        List<MenuItem> result = entityManager
            .createQuery(
                "select menuItem from MenuItem menuItem left join fetch menuItem.allergenses where menuItem in :menuItems",
                MenuItem.class
            )
            .setParameter(MENUITEMS_PARAMETER, menuItems)
            .getResultList();
        Collections.sort(result, (o1, o2) -> Integer.compare(order.get(o1.getId()), order.get(o2.getId())));
        return result;
    }
}
