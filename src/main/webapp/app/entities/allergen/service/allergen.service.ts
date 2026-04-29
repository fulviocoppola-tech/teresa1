import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { isPresent } from 'app/core/util/operators';
import { IAllergen, NewAllergen } from '../allergen.model';

export type PartialUpdateAllergen = Partial<IAllergen> & Pick<IAllergen, 'id'>;

@Injectable()
export class AllergensService {
  readonly allergensParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly allergensResource = httpResource<IAllergen[]>(() => {
    const params = this.allergensParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of allergen that have been fetched. It is updated when the allergensResource emits a new value.
   * In case of error while fetching the allergens, the signal is set to an empty array.
   */
  readonly allergens = computed(() => (this.allergensResource.hasValue() ? this.allergensResource.value() : []));
  protected readonly applicationConfigService = inject(ApplicationConfigService);
  protected readonly resourceUrl = this.applicationConfigService.getEndpointFor('api/allergens');
}

@Injectable({ providedIn: 'root' })
export class AllergenService extends AllergensService {
  protected readonly http = inject(HttpClient);

  create(allergen: NewAllergen): Observable<IAllergen> {
    return this.http.post<IAllergen>(this.resourceUrl, allergen);
  }

  update(allergen: IAllergen): Observable<IAllergen> {
    return this.http.put<IAllergen>(`${this.resourceUrl}/${encodeURIComponent(this.getAllergenIdentifier(allergen))}`, allergen);
  }

  partialUpdate(allergen: PartialUpdateAllergen): Observable<IAllergen> {
    return this.http.patch<IAllergen>(`${this.resourceUrl}/${encodeURIComponent(this.getAllergenIdentifier(allergen))}`, allergen);
  }

  find(id: number): Observable<IAllergen> {
    return this.http.get<IAllergen>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IAllergen[]>> {
    const options = createRequestOption(req);
    return this.http.get<IAllergen[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getAllergenIdentifier(allergen: Pick<IAllergen, 'id'>): number {
    return allergen.id;
  }

  compareAllergen(o1: Pick<IAllergen, 'id'> | null, o2: Pick<IAllergen, 'id'> | null): boolean {
    return o1 && o2 ? this.getAllergenIdentifier(o1) === this.getAllergenIdentifier(o2) : o1 === o2;
  }

  addAllergenToCollectionIfMissing<Type extends Pick<IAllergen, 'id'>>(
    allergenCollection: Type[],
    ...allergensToCheck: (Type | null | undefined)[]
  ): Type[] {
    const allergens: Type[] = allergensToCheck.filter(isPresent);
    if (allergens.length > 0) {
      const allergenCollectionIdentifiers = allergenCollection.map(allergenItem => this.getAllergenIdentifier(allergenItem));
      const allergensToAdd = allergens.filter(allergenItem => {
        const allergenIdentifier = this.getAllergenIdentifier(allergenItem);
        if (allergenCollectionIdentifiers.includes(allergenIdentifier)) {
          return false;
        }
        allergenCollectionIdentifiers.push(allergenIdentifier);
        return true;
      });
      return [...allergensToAdd, ...allergenCollection];
    }
    return allergenCollection;
  }
}
