import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { IMenuItem } from 'app/entities/menu-item/menu-item.model';
import { MenuItemService } from 'app/entities/menu-item/service/menu-item.service';
import { AlertError } from 'app/shared/alert/alert-error';
import { IAllergen } from '../allergen.model';
import { AllergenService } from '../service/allergen.service';

import { AllergenFormGroup, AllergenFormService } from './allergen-form.service';

@Component({
  selector: 'jhi-allergen-update',
  templateUrl: './allergen-update.html',
  imports: [FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class AllergenUpdate implements OnInit {
  readonly isSaving = signal(false);
  allergen: IAllergen | null = null;

  menuItemsSharedCollection = signal<IMenuItem[]>([]);

  protected allergenService = inject(AllergenService);
  protected allergenFormService = inject(AllergenFormService);
  protected menuItemService = inject(MenuItemService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: AllergenFormGroup = this.allergenFormService.createAllergenFormGroup();

  compareMenuItem = (o1: IMenuItem | null, o2: IMenuItem | null): boolean => this.menuItemService.compareMenuItem(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ allergen }) => {
      this.allergen = allergen;
      if (allergen) {
        this.updateForm(allergen);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const allergen = this.allergenFormService.getAllergen(this.editForm);
    if (allergen.id === null) {
      this.subscribeToSaveResponse(this.allergenService.create(allergen));
    } else {
      this.subscribeToSaveResponse(this.allergenService.update(allergen));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IAllergen | null>): void {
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

  protected updateForm(allergen: IAllergen): void {
    this.allergen = allergen;
    this.allergenFormService.resetForm(this.editForm, allergen);

    this.menuItemsSharedCollection.update(menuItems =>
      this.menuItemService.addMenuItemToCollectionIfMissing<IMenuItem>(menuItems, ...(allergen.menuItemses ?? [])),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.menuItemService
      .query()
      .pipe(map((res: HttpResponse<IMenuItem[]>) => res.body ?? []))
      .pipe(
        map((menuItems: IMenuItem[]) =>
          this.menuItemService.addMenuItemToCollectionIfMissing<IMenuItem>(menuItems, ...(this.allergen?.menuItemses ?? [])),
        ),
      )
      .subscribe((menuItems: IMenuItem[]) => this.menuItemsSharedCollection.set(menuItems));
  }
}
