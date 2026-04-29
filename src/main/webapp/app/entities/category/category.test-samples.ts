import { ICategory, NewCategory } from './category.model';

export const sampleWithRequiredData: ICategory = {
  id: 8109,
  name: 'midst croon cautiously',
  type: 'SECONDI',
};

export const sampleWithPartialData: ICategory = {
  id: 7001,
  name: 'mmm summarise far',
  type: 'DOLCI',
  description: 'adumbrate',
  displayOrder: 16787,
};

export const sampleWithFullData: ICategory = {
  id: 28780,
  name: 'ouch',
  type: 'PRIMI',
  description: 'flight',
  displayOrder: 16909,
};

export const sampleWithNewData: NewCategory = {
  name: 'where pfft regularly',
  type: 'DOLCI',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
