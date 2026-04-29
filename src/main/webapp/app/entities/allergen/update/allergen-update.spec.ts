import { beforeEach, describe, expect, it, vitest } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { Subject, from, of } from 'rxjs';

import { IMenuItem } from 'app/entities/menu-item/menu-item.model';
import { MenuItemService } from 'app/entities/menu-item/service/menu-item.service';
import { IAllergen } from '../allergen.model';
import { AllergenService } from '../service/allergen.service';

import { AllergenFormService } from './allergen-form.service';
import { AllergenUpdate } from './allergen-update';

describe('Allergen Management Update Component', () => {
  let comp: AllergenUpdate;
  let fixture: ComponentFixture<AllergenUpdate>;
  let activatedRoute: ActivatedRoute;
  let allergenFormService: AllergenFormService;
  let allergenService: AllergenService;
  let menuItemService: MenuItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    });

    fixture = TestBed.createComponent(AllergenUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    allergenFormService = TestBed.inject(AllergenFormService);
    allergenService = TestBed.inject(AllergenService);
    menuItemService = TestBed.inject(MenuItemService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call MenuItem query and add missing value', () => {
      const allergen: IAllergen = { id: 55 };
      const menuItemses: IMenuItem[] = [{ id: 11248 }];
      allergen.menuItemses = menuItemses;

      const menuItemCollection: IMenuItem[] = [{ id: 11248 }];
      vitest.spyOn(menuItemService, 'query').mockReturnValue(of(new HttpResponse({ body: menuItemCollection })));
      const additionalMenuItems = [...menuItemses];
      const expectedCollection: IMenuItem[] = [...additionalMenuItems, ...menuItemCollection];
      vitest.spyOn(menuItemService, 'addMenuItemToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ allergen });
      comp.ngOnInit();

      expect(menuItemService.query).toHaveBeenCalled();
      expect(menuItemService.addMenuItemToCollectionIfMissing).toHaveBeenCalledWith(
        menuItemCollection,
        ...additionalMenuItems.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.menuItemsSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const allergen: IAllergen = { id: 55 };
      const menuItems: IMenuItem = { id: 11248 };
      allergen.menuItemses = [menuItems];

      activatedRoute.data = of({ allergen });
      comp.ngOnInit();

      expect(comp.menuItemsSharedCollection()).toContainEqual(menuItems);
      expect(comp.allergen).toEqual(allergen);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAllergen>();
      const allergen = { id: 12650 };
      vitest.spyOn(allergenFormService, 'getAllergen').mockReturnValue(allergen);
      vitest.spyOn(allergenService, 'update').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ allergen });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(allergen);
      saveSubject.complete();

      // THEN
      expect(allergenFormService.getAllergen).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(allergenService.update).toHaveBeenCalledWith(expect.objectContaining(allergen));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IAllergen>();
      const allergen = { id: 12650 };
      vitest.spyOn(allergenFormService, 'getAllergen').mockReturnValue({ id: null });
      vitest.spyOn(allergenService, 'create').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ allergen: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(allergen);
      saveSubject.complete();

      // THEN
      expect(allergenFormService.getAllergen).toHaveBeenCalled();
      expect(allergenService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IAllergen>();
      const allergen = { id: 12650 };
      vitest.spyOn(allergenService, 'update').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ allergen });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(allergenService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareMenuItem', () => {
      it('should forward to menuItemService', () => {
        const entity = { id: 11248 };
        const entity2 = { id: 12993 };
        vitest.spyOn(menuItemService, 'compareMenuItem');
        comp.compareMenuItem(entity, entity2);
        expect(menuItemService.compareMenuItem).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
