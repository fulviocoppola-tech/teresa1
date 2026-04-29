import { Routes } from '@angular/router';

import { ASC } from 'app/config/navigation.constants';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

import MenuItemResolve from './route/menu-item-routing-resolve.service';

const menuItemRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/menu-item').then(m => m.MenuItem),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/menu-item-detail').then(m => m.MenuItemDetail),
    resolve: {
      menuItem: MenuItemResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/menu-item-update').then(m => m.MenuItemUpdate),
    resolve: {
      menuItem: MenuItemResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/menu-item-update').then(m => m.MenuItemUpdate),
    resolve: {
      menuItem: MenuItemResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default menuItemRoute;
