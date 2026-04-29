import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert } from 'app/shared/alert/alert';
import { AlertError } from 'app/shared/alert/alert-error';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { IMenuItem } from '../menu-item.model';

@Component({
  selector: 'jhi-menu-item-detail',
  templateUrl: './menu-item-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, RouterLink, FormatMediumDatetimePipe],
})
export class MenuItemDetail {
  readonly menuItem = input<IMenuItem | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
