import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';

import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { AlertError } from 'app/shared/alert/alert-error';
import { IAllergen } from '../allergen.model';
import { AllergenService } from '../service/allergen.service';

@Component({
  templateUrl: './allergen-delete-dialog.html',
  imports: [FormsModule, FontAwesomeModule, AlertError],
})
export class AllergenDeleteDialog {
  allergen?: IAllergen;

  protected readonly allergenService = inject(AllergenService);
  protected readonly activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.allergenService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
