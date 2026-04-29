import { IAllergen, NewAllergen } from './allergen.model';

export const sampleWithRequiredData: IAllergen = {
  id: 21366,
  name: 'horn reassuringly',
  code: 'at brisk',
};

export const sampleWithPartialData: IAllergen = {
  id: 1366,
  name: 'boo phew',
  code: 'blushing',
  description: 'schedule atop supposing',
};

export const sampleWithFullData: IAllergen = {
  id: 24176,
  name: 'modulo',
  code: 'as',
  description: 'nicely owlishly',
};

export const sampleWithNewData: NewAllergen = {
  name: 'monthly',
  code: 'joyous veto',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
