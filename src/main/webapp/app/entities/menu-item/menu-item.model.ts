import dayjs from 'dayjs/esm';

import { IAllergen } from 'app/entities/allergen/allergen.model';
import { ICategory } from 'app/entities/category/category.model';

export interface IMenuItem {
  id: number;
  name?: string | null;
  description?: string | null;
  price?: number | null;
  imageUrl?: string | null;
  available?: boolean | null;
  preparationTime?: number | null;
  createdDate?: dayjs.Dayjs | null;
  updatedDate?: dayjs.Dayjs | null;
  category?: Pick<ICategory, 'id' | 'name'> | null;
  allergenses?: Pick<IAllergen, 'id' | 'name'>[] | null;
}

export type NewMenuItem = Omit<IMenuItem, 'id'> & { id: null };
