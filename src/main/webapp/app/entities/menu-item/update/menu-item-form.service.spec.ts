import { beforeEach, describe, expect, it } from 'vitest';
import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../menu-item.test-samples';

import { MenuItemFormService } from './menu-item-form.service';

describe('MenuItem Form Service', () => {
  let service: MenuItemFormService;

  beforeEach(() => {
    service = TestBed.inject(MenuItemFormService);
  });

  describe('Service methods', () => {
    describe('createMenuItemFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createMenuItemFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            name: expect.any(Object),
            description: expect.any(Object),
            price: expect.any(Object),
            imageUrl: expect.any(Object),
            available: expect.any(Object),
            preparationTime: expect.any(Object),
            createdDate: expect.any(Object),
            updatedDate: expect.any(Object),
            category: expect.any(Object),
            allergenses: expect.any(Object),
          }),
        );
      });

      it('passing IMenuItem should create a new form with FormGroup', () => {
        const formGroup = service.createMenuItemFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            name: expect.any(Object),
            description: expect.any(Object),
            price: expect.any(Object),
            imageUrl: expect.any(Object),
            available: expect.any(Object),
            preparationTime: expect.any(Object),
            createdDate: expect.any(Object),
            updatedDate: expect.any(Object),
            category: expect.any(Object),
            allergenses: expect.any(Object),
          }),
        );
      });
    });

    describe('getMenuItem', () => {
      it('should return NewMenuItem for default MenuItem initial value', () => {
        const formGroup = service.createMenuItemFormGroup(sampleWithNewData);

        const menuItem = service.getMenuItem(formGroup);

        expect(menuItem).toMatchObject(sampleWithNewData);
      });

      it('should return NewMenuItem for empty MenuItem initial value', () => {
        const formGroup = service.createMenuItemFormGroup();

        const menuItem = service.getMenuItem(formGroup);

        expect(menuItem).toMatchObject({});
      });

      it('should return IMenuItem', () => {
        const formGroup = service.createMenuItemFormGroup(sampleWithRequiredData);

        const menuItem = service.getMenuItem(formGroup);

        expect(menuItem).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IMenuItem should not enable id FormControl', () => {
        const formGroup = service.createMenuItemFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewMenuItem should disable id FormControl', () => {
        const formGroup = service.createMenuItemFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
