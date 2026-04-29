package com.mycompany.myapp.repository;

import com.mycompany.myapp.domain.MenuItem;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;

public interface MenuItemRepositoryWithBagRelationships {
    Optional<MenuItem> fetchBagRelationships(Optional<MenuItem> menuItem);

    List<MenuItem> fetchBagRelationships(List<MenuItem> menuItems);

    Page<MenuItem> fetchBagRelationships(Page<MenuItem> menuItems);
}
