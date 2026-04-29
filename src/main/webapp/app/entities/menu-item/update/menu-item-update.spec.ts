import { beforeEach, describe, expect, it, vitest } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { Subject, from, of } from 'rxjs';

import { IAllergen } from 'app/entities/allergen/allergen.model';
import { AllergenService } from 'app/entities/allergen/service/allergen.service';
import { ICategory } from 'app/entities/category/category.model';
import { CategoryService } from 'app/entities/category/service/category.service';
import { IMenuItem } from '../menu-item.model';
import { MenuItemService } from '../service/menu-item.service';

import { MenuItemFormService } from './menu-item-form.service';
import { MenuItemUpdate } from './menu-item-update';

describe('MenuItem Management Update Component', () => {
  let comp: MenuItemUpdate;
  let fixture: ComponentFixture<MenuItemUpdate>;
  let activatedRoute: ActivatedRoute;
  let menuItemFormService: MenuItemFormService;
  let menuItemService: MenuItemService;
  let categoryService: CategoryService;
  let allergenService: AllergenService;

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

    fixture = TestBed.createComponent(MenuItemUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    menuItemFormService = TestBed.inject(MenuItemFormService);
    menuItemService = TestBed.inject(MenuItemService);
    categoryService = TestBed.inject(CategoryService);
    allergenService = TestBed.inject(AllergenService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Category query and add missing value', () => {
      const menuItem: IMenuItem = { id: 12993 };
      const category: ICategory = { id: 6752 };
      menuItem.category = category;

      const categoryCollection: ICategory[] = [{ id: 6752 }];
      vitest.spyOn(categoryService, 'query').mockReturnValue(of(new HttpResponse({ body: categoryCollection })));
      const additionalCategories = [category];
      const expectedCollection: ICategory[] = [...additionalCategories, ...categoryCollection];
      vitest.spyOn(categoryService, 'addCategoryToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ menuItem });
      comp.ngOnInit();

      expect(categoryService.query).toHaveBeenCalled();
      expect(categoryService.addCategoryToCollectionIfMissing).toHaveBeenCalledWith(
        categoryCollection,
        ...additionalCategories.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.categoriesSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Allergen query and add missing value', () => {
      const menuItem: IMenuItem = { id: 12993 };
      const allergenses: IAllergen[] = [{ id: 12650 }];
      menuItem.allergenses = allergenses;

      const allergenCollection: IAllergen[] = [{ id: 12650 }];
      vitest.spyOn(allergenService, 'query').mockReturnValue(of(new HttpResponse({ body: allergenCollection })));
      const additionalAllergens = [...allergenses];
      const expectedCollection: IAllergen[] = [...additionalAllergens, ...allergenCollection];
      vitest.spyOn(allergenService, 'addAllergenToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ menuItem });
      comp.ngOnInit();

      expect(allergenService.query).toHaveBeenCalled();
      expect(allergenService.addAllergenToCollectionIfMissing).toHaveBeenCalledWith(
        allergenCollection,
        ...additionalAllergens.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.allergensSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const menuItem: IMenuItem = { id: 12993 };
      const category: ICategory = { id: 6752 };
      menuItem.category = category;
      const allergens: IAllergen = { id: 12650 };
      menuItem.allergenses = [allergens];

      activatedRoute.data = of({ menuItem });
      comp.ngOnInit();

      expect(comp.categoriesSharedCollection()).toContainEqual(category);
      expect(comp.allergensSharedCollection()).toContainEqual(allergens);
      expect(comp.menuItem).toEqual(menuItem);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMenuItem>();
      const menuItem = { id: 11248 };
      vitest.spyOn(menuItemFormService, 'getMenuItem').mockReturnValue(menuItem);
      vitest.spyOn(menuItemService, 'update').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ menuItem });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(menuItem);
      saveSubject.complete();

      // THEN
      expect(menuItemFormService.getMenuItem).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(menuItemService.update).toHaveBeenCalledWith(expect.objectContaining(menuItem));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IMenuItem>();
      const menuItem = { id: 11248 };
      vitest.spyOn(menuItemFormService, 'getMenuItem').mockReturnValue({ id: null });
      vitest.spyOn(menuItemService, 'create').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ menuItem: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(menuItem);
      saveSubject.complete();

      // THEN
      expect(menuItemFormService.getMenuItem).toHaveBeenCalled();
      expect(menuItemService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IMenuItem>();
      const menuItem = { id: 11248 };
      vitest.spyOn(menuItemService, 'update').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ menuItem });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(menuItemService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareCategory', () => {
      it('should forward to categoryService', () => {
        const entity = { id: 6752 };
        const entity2 = { id: 4374 };
        vitest.spyOn(categoryService, 'compareCategory');
        comp.compareCategory(entity, entity2);
        expect(categoryService.compareCategory).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareAllergen', () => {
      it('should forward to allergenService', () => {
        const entity = { id: 12650 };
        const entity2 = { id: 55 };
        vitest.spyOn(allergenService, 'compareAllergen');
        comp.compareAllergen(entity, entity2);
        expect(allergenService.compareAllergen).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
