import dayjs from 'dayjs/esm';

import { IMenuItem, NewMenuItem } from './menu-item.model';

export const sampleWithRequiredData: IMenuItem = {
  id: 3485,
  name: 'frankly gadzooks',
  description: 'mummify',
  price: 15515.26,
  available: false,
};

export const sampleWithPartialData: IMenuItem = {
  id: 25750,
  name: 'since',
  description: 'blond for whereas',
  price: 26088.43,
  imageUrl: 'while nauseate pale',
  available: true,
  preparationTime: 3751,
  updatedDate: dayjs('2026-04-28T20:14'),
};

export const sampleWithFullData: IMenuItem = {
  id: 3737,
  name: 'playfully knowledgeable',
  description: 'yet so shiny',
  price: 9847.35,
  imageUrl: 'ice-cream',
  available: false,
  preparationTime: 10680,
  createdDate: dayjs('2026-04-28T14:49'),
  updatedDate: dayjs('2026-04-28T15:55'),
};

export const sampleWithNewData: NewMenuItem = {
  name: 'under',
  description: 'stingy jubilantly',
  price: 23667.12,
  available: false,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
