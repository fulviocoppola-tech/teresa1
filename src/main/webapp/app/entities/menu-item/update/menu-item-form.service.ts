import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IMenuItem, NewMenuItem } from '../menu-item.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IMenuItem for edit and NewMenuItemFormGroupInput for create.
 */
type MenuItemFormGroupInput = IMenuItem | PartialWithRequiredKeyOf<NewMenuItem>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IMenuItem | NewMenuItem> = Omit<T, 'createdDate' | 'updatedDate'> & {
  createdDate?: string | null;
  updatedDate?: string | null;
};

type MenuItemFormRawValue = FormValueOf<IMenuItem>;

type NewMenuItemFormRawValue = FormValueOf<NewMenuItem>;

type MenuItemFormDefaults = Pick<NewMenuItem, 'id' | 'available' | 'createdDate' | 'updatedDate' | 'allergenses'>;

type MenuItemFormGroupContent = {
  id: FormControl<MenuItemFormRawValue['id'] | NewMenuItem['id']>;
  name: FormControl<MenuItemFormRawValue['name']>;
  description: FormControl<MenuItemFormRawValue['description']>;
  price: FormControl<MenuItemFormRawValue['price']>;
  imageUrl: FormControl<MenuItemFormRawValue['imageUrl']>;
  available: FormControl<MenuItemFormRawValue['available']>;
  preparationTime: FormControl<MenuItemFormRawValue['preparationTime']>;
  createdDate: FormControl<MenuItemFormRawValue['createdDate']>;
  updatedDate: FormControl<MenuItemFormRawValue['updatedDate']>;
  category: FormControl<MenuItemFormRawValue['category']>;
  allergenses: FormControl<MenuItemFormRawValue['allergenses']>;
};

export type MenuItemFormGroup = FormGroup<MenuItemFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class MenuItemFormService {
  createMenuItemFormGroup(menuItem?: MenuItemFormGroupInput): MenuItemFormGroup {
    const menuItemRawValue = this.convertMenuItemToMenuItemRawValue({
      ...this.getFormDefaults(),
      ...(menuItem ?? { id: null }),
    });
    return new FormGroup<MenuItemFormGroupContent>({
      id: new FormControl(
        { value: menuItemRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      name: new FormControl(menuItemRawValue.name, {
        validators: [Validators.required],
      }),
      description: new FormControl(menuItemRawValue.description, {
        validators: [Validators.required],
      }),
      price: new FormControl(menuItemRawValue.price, {
        validators: [Validators.required, Validators.min(0)],
      }),
      imageUrl: new FormControl(menuItemRawValue.imageUrl),
      available: new FormControl(menuItemRawValue.available, {
        validators: [Validators.required],
      }),
      preparationTime: new FormControl(menuItemRawValue.preparationTime),
      createdDate: new FormControl(menuItemRawValue.createdDate),
      updatedDate: new FormControl(menuItemRawValue.updatedDate),
      category: new FormControl(menuItemRawValue.category, {
        validators: [Validators.required],
      }),
      allergenses: new FormControl(menuItemRawValue.allergenses ?? []),
    });
  }

  getMenuItem(form: MenuItemFormGroup): IMenuItem | NewMenuItem {
    return this.convertMenuItemRawValueToMenuItem(form.getRawValue() as MenuItemFormRawValue | NewMenuItemFormRawValue);
  }

  resetForm(form: MenuItemFormGroup, menuItem: MenuItemFormGroupInput): void {
    const menuItemRawValue = this.convertMenuItemToMenuItemRawValue({ ...this.getFormDefaults(), ...menuItem });
    form.reset({
      ...menuItemRawValue,
      id: { value: menuItemRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): MenuItemFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      available: false,
      createdDate: currentTime,
      updatedDate: currentTime,
      allergenses: [],
    };
  }

  private convertMenuItemRawValueToMenuItem(rawMenuItem: MenuItemFormRawValue | NewMenuItemFormRawValue): IMenuItem | NewMenuItem {
    return {
      ...rawMenuItem,
      createdDate: dayjs(rawMenuItem.createdDate, DATE_TIME_FORMAT),
      updatedDate: dayjs(rawMenuItem.updatedDate, DATE_TIME_FORMAT),
    };
  }

  private convertMenuItemToMenuItemRawValue(
    menuItem: IMenuItem | (Partial<NewMenuItem> & MenuItemFormDefaults),
  ): MenuItemFormRawValue | PartialWithRequiredKeyOf<NewMenuItemFormRawValue> {
    return {
      ...menuItem,
      createdDate: menuItem.createdDate ? menuItem.createdDate.format(DATE_TIME_FORMAT) : undefined,
      updatedDate: menuItem.updatedDate ? menuItem.updatedDate.format(DATE_TIME_FORMAT) : undefined,
      allergenses: menuItem.allergenses ?? [],
    };
  }
}
