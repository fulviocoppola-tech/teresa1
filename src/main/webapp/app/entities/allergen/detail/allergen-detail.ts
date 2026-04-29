import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert } from 'app/shared/alert/alert';
import { AlertError } from 'app/shared/alert/alert-error';
import { IAllergen } from '../allergen.model';

@Component({
  selector: 'jhi-allergen-detail',
  templateUrl: './allergen-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, RouterLink],
})
export class AllergenDetail {
  readonly allergen = input<IAllergen | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
