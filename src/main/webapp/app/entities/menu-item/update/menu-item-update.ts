import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { IAllergen } from 'app/entities/allergen/allergen.model';
import { AllergenService } from 'app/entities/allergen/service/allergen.service';
import { ICategory } from 'app/entities/category/category.model';
import { CategoryService } from 'app/entities/category/service/category.service';
import { AlertError } from 'app/shared/alert/alert-error';
import { IMenuItem } from '../menu-item.model';
import { MenuItemService } from '../service/menu-item.service';

import { MenuItemFormGroup, MenuItemFormService } from './menu-item-form.service';

@Component({
  selector: 'jhi-menu-item-update',
  templateUrl: './menu-item-update.html',
  imports: [FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class MenuItemUpdate implements OnInit {
  readonly isSaving = signal(false);
  menuItem: IMenuItem | null = null;

  categoriesSharedCollection = signal<ICategory[]>([]);
  allergensSharedCollection = signal<IAllergen[]>([]);

  protected menuItemService = inject(MenuItemService);
  protected menuItemFormService = inject(MenuItemFormService);
  protected categoryService = inject(CategoryService);
  protected allergenService = inject(AllergenService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: MenuItemFormGroup = this.menuItemFormService.createMenuItemFormGroup();

  compareCategory = (o1: ICategory | null, o2: ICategory | null): boolean => this.categoryService.compareCategory(o1, o2);

  compareAllergen = (o1: IAllergen | null, o2: IAllergen | null): boolean => this.allergenService.compareAllergen(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ menuItem }) => {
      this.menuItem = menuItem;
      if (menuItem) {
        this.updateForm(menuItem);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const menuItem = this.menuItemFormService.getMenuItem(this.editForm);
    if (menuItem.id === null) {
      this.subscribeToSaveResponse(this.menuItemService.create(menuItem));
    } else {
      this.subscribeToSaveResponse(this.menuItemService.update(menuItem));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IMenuItem | null>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving.set(false);
  }

  protected updateForm(menuItem: IMenuItem): void {
    this.menuItem = menuItem;
    this.menuItemFormService.resetForm(this.editForm, menuItem);

    this.categoriesSharedCollection.update(categories =>
      this.categoryService.addCategoryToCollectionIfMissing<ICategory>(categories, menuItem.category),
    );
    this.allergensSharedCollection.update(allergens =>
      this.allergenService.addAllergenToCollectionIfMissing<IAllergen>(allergens, ...(menuItem.allergenses ?? [])),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.categoryService
      .query()
      .pipe(map((res: HttpResponse<ICategory[]>) => res.body ?? []))
      .pipe(
        map((categories: ICategory[]) =>
          this.categoryService.addCategoryToCollectionIfMissing<ICategory>(categories, this.menuItem?.category),
        ),
      )
      .subscribe((categories: ICategory[]) => this.categoriesSharedCollection.set(categories));

    this.allergenService
      .query()
      .pipe(map((res: HttpResponse<IAllergen[]>) => res.body ?? []))
      .pipe(
        map((allergens: IAllergen[]) =>
          this.allergenService.addAllergenToCollectionIfMissing<IAllergen>(allergens, ...(this.menuItem?.allergenses ?? [])),
        ),
      )
      .subscribe((allergens: IAllergen[]) => this.allergensSharedCollection.set(allergens));
  }
}
