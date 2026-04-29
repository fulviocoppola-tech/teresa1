import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../allergen.test-samples';

import { AllergenFormService } from './allergen-form.service';

describe('Allergen Form Service', () => {
  let service: AllergenFormService;

  beforeEach(() => {
    service = TestBed.inject(AllergenFormService);
  });

  describe('Service methods', () => {
    describe('createAllergenFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createAllergenFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            name: expect.any(Object),
            code: expect.any(Object),
            description: expect.any(Object),
            menuItemses: expect.any(Object),
          }),
        );
      });

      it('passing IAllergen should create a new form with FormGroup', () => {
        const formGroup = service.createAllergenFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            name: expect.any(Object),
            code: expect.any(Object),
            description: expect.any(Object),
            menuItemses: expect.any(Object),
          }),
        );
      });
    });

    describe('getAllergen', () => {
      it('should return NewAllergen for default Allergen initial value', () => {
        const formGroup = service.createAllergenFormGroup(sampleWithNewData);

        const allergen = service.getAllergen(formGroup);

        expect(allergen).toMatchObject(sampleWithNewData);
      });

      it('should return NewAllergen for empty Allergen initial value', () => {
        const formGroup = service.createAllergenFormGroup();

        const allergen = service.getAllergen(formGroup);

        expect(allergen).toMatchObject({});
      });

      it('should return IAllergen', () => {
        const formGroup = service.createAllergenFormGroup(sampleWithRequiredData);

        const allergen = service.getAllergen(formGroup);

        expect(allergen).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IAllergen should not enable id FormControl', () => {
        const formGroup = service.createAllergenFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewAllergen should disable id FormControl', () => {
        const formGroup = service.createAllergenFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
