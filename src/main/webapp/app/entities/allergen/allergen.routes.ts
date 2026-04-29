import { Routes } from '@angular/router';

import { ASC } from 'app/config/navigation.constants';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

import AllergenResolve from './route/allergen-routing-resolve.service';

const allergenRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/allergen').then(m => m.Allergen),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/allergen-detail').then(m => m.AllergenDetail),
    resolve: {
      allergen: AllergenResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/allergen-update').then(m => m.AllergenUpdate),
    resolve: {
      allergen: AllergenResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/allergen-update').then(m => m.AllergenUpdate),
    resolve: {
      allergen: AllergenResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default allergenRoute;
