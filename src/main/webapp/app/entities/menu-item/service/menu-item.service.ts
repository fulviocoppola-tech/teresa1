import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { isPresent } from 'app/core/util/operators';
import { IMenuItem, NewMenuItem } from '../menu-item.model';

export type PartialUpdateMenuItem = Partial<IMenuItem> & Pick<IMenuItem, 'id'>;

type RestOf<T extends IMenuItem | NewMenuItem> = Omit<T, 'createdDate' | 'updatedDate'> & {
  createdDate?: string | null;
  updatedDate?: string | null;
};

export type RestMenuItem = RestOf<IMenuItem>;

export type NewRestMenuItem = RestOf<NewMenuItem>;

export type PartialUpdateRestMenuItem = RestOf<PartialUpdateMenuItem>;

@Injectable()
export class MenuItemsService {
  readonly menuItemsParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly menuItemsResource = httpResource<RestMenuItem[]>(() => {
    const params = this.menuItemsParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of menuItem that have been fetched. It is updated when the menuItemsResource emits a new value.
   * In case of error while fetching the menuItems, the signal is set to an empty array.
   */
  readonly menuItems = computed(() =>
    (this.menuItemsResource.hasValue() ? this.menuItemsResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly applicationConfigService = inject(ApplicationConfigService);
  protected readonly resourceUrl = this.applicationConfigService.getEndpointFor('api/menu-items');

  protected convertValueFromServer(restMenuItem: RestMenuItem): IMenuItem {
    return {
      ...restMenuItem,
      createdDate: restMenuItem.createdDate ? dayjs(restMenuItem.createdDate) : undefined,
      updatedDate: restMenuItem.updatedDate ? dayjs(restMenuItem.updatedDate) : undefined,
    };
  }
}

@Injectable({ providedIn: 'root' })
export class MenuItemService extends MenuItemsService {
  protected readonly http = inject(HttpClient);

  create(menuItem: NewMenuItem): Observable<IMenuItem> {
    const copy = this.convertValueFromClient(menuItem);
    return this.http.post<RestMenuItem>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(menuItem: IMenuItem): Observable<IMenuItem> {
    const copy = this.convertValueFromClient(menuItem);
    return this.http
      .put<RestMenuItem>(`${this.resourceUrl}/${encodeURIComponent(this.getMenuItemIdentifier(menuItem))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(menuItem: PartialUpdateMenuItem): Observable<IMenuItem> {
    const copy = this.convertValueFromClient(menuItem);
    return this.http
      .patch<RestMenuItem>(`${this.resourceUrl}/${encodeURIComponent(this.getMenuItemIdentifier(menuItem))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IMenuItem> {
    return this.http
      .get<RestMenuItem>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IMenuItem[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestMenuItem[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getMenuItemIdentifier(menuItem: Pick<IMenuItem, 'id'>): number {
    return menuItem.id;
  }

  compareMenuItem(o1: Pick<IMenuItem, 'id'> | null, o2: Pick<IMenuItem, 'id'> | null): boolean {
    return o1 && o2 ? this.getMenuItemIdentifier(o1) === this.getMenuItemIdentifier(o2) : o1 === o2;
  }

  addMenuItemToCollectionIfMissing<Type extends Pick<IMenuItem, 'id'>>(
    menuItemCollection: Type[],
    ...menuItemsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const menuItems: Type[] = menuItemsToCheck.filter(isPresent);
    if (menuItems.length > 0) {
      const menuItemCollectionIdentifiers = menuItemCollection.map(menuItemItem => this.getMenuItemIdentifier(menuItemItem));
      const menuItemsToAdd = menuItems.filter(menuItemItem => {
        const menuItemIdentifier = this.getMenuItemIdentifier(menuItemItem);
        if (menuItemCollectionIdentifiers.includes(menuItemIdentifier)) {
          return false;
        }
        menuItemCollectionIdentifiers.push(menuItemIdentifier);
        return true;
      });
      return [...menuItemsToAdd, ...menuItemCollection];
    }
    return menuItemCollection;
  }

  protected convertValueFromClient<T extends IMenuItem | NewMenuItem | PartialUpdateMenuItem>(menuItem: T): RestOf<T> {
    return {
      ...menuItem,
      createdDate: menuItem.createdDate?.toJSON() ?? null,
      updatedDate: menuItem.updatedDate?.toJSON() ?? null,
    };
  }

  protected convertResponseFromServer(res: RestMenuItem): IMenuItem {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestMenuItem[]): IMenuItem[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
