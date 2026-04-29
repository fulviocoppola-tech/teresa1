import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IAllergen, NewAllergen } from '../allergen.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IAllergen for edit and NewAllergenFormGroupInput for create.
 */
type AllergenFormGroupInput = IAllergen | PartialWithRequiredKeyOf<NewAllergen>;

type AllergenFormDefaults = Pick<NewAllergen, 'id' | 'menuItemses'>;

type AllergenFormGroupContent = {
  id: FormControl<IAllergen['id'] | NewAllergen['id']>;
  name: FormControl<IAllergen['name']>;
  code: FormControl<IAllergen['code']>;
  description: FormControl<IAllergen['description']>;
  menuItemses: FormControl<IAllergen['menuItemses']>;
};

export type AllergenFormGroup = FormGroup<AllergenFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class AllergenFormService {
  createAllergenFormGroup(allergen?: AllergenFormGroupInput): AllergenFormGroup {
    const allergenRawValue = {
      ...this.getFormDefaults(),
      ...(allergen ?? { id: null }),
    };
    return new FormGroup<AllergenFormGroupContent>({
      id: new FormControl(
        { value: allergenRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      name: new FormControl(allergenRawValue.name, {
        validators: [Validators.required],
      }),
      code: new FormControl(allergenRawValue.code, {
        validators: [Validators.required],
      }),
      description: new FormControl(allergenRawValue.description),
      menuItemses: new FormControl(allergenRawValue.menuItemses ?? []),
    });
  }

  getAllergen(form: AllergenFormGroup): IAllergen | NewAllergen {
    return form.getRawValue() as IAllergen | NewAllergen;
  }

  resetForm(form: AllergenFormGroup, allergen: AllergenFormGroupInput): void {
    const allergenRawValue = { ...this.getFormDefaults(), ...allergen };
    form.reset({
      ...allergenRawValue,
      id: { value: allergenRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): AllergenFormDefaults {
    return {
      id: null,
      menuItemses: [],
    };
  }
}
