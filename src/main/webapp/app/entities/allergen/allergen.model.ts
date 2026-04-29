import { IMenuItem } from 'app/entities/menu-item/menu-item.model';

export interface IAllergen {
  id: number;
  name?: string | null;
  code?: string | null;
  description?: string | null;
  menuItemses?: Pick<IMenuItem, 'id'>[] | null;
}

export type NewAllergen = Omit<IAllergen, 'id'> & { id: null };
