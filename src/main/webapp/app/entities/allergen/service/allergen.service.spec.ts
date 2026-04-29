import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { IAllergen } from '../allergen.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../allergen.test-samples';

import { AllergenService } from './allergen.service';

const requireRestSample: IAllergen = {
  ...sampleWithRequiredData,
};

describe('Allergen Service', () => {
  let service: AllergenService;
  let httpMock: HttpTestingController;
  let expectedResult: IAllergen | IAllergen[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(AllergenService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find(123).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create a Allergen', () => {
      const allergen = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(allergen).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Allergen', () => {
      const allergen = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(allergen).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Allergen', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Allergen', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Allergen', () => {
      service.delete(123).subscribe();

      const requests = httpMock.match({ method: 'DELETE' });
      expect(requests.length).toBe(1);
    });

    describe('addAllergenToCollectionIfMissing', () => {
      it('should add a Allergen to an empty array', () => {
        const allergen: IAllergen = sampleWithRequiredData;
        expectedResult = service.addAllergenToCollectionIfMissing([], allergen);
        expect(expectedResult).toEqual([allergen]);
      });

      it('should not add a Allergen to an array that contains it', () => {
        const allergen: IAllergen = sampleWithRequiredData;
        const allergenCollection: IAllergen[] = [
          {
            ...allergen,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addAllergenToCollectionIfMissing(allergenCollection, allergen);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Allergen to an array that doesn't contain it", () => {
        const allergen: IAllergen = sampleWithRequiredData;
        const allergenCollection: IAllergen[] = [sampleWithPartialData];
        expectedResult = service.addAllergenToCollectionIfMissing(allergenCollection, allergen);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(allergen);
      });

      it('should add only unique Allergen to an array', () => {
        const allergenArray: IAllergen[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const allergenCollection: IAllergen[] = [sampleWithRequiredData];
        expectedResult = service.addAllergenToCollectionIfMissing(allergenCollection, ...allergenArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const allergen: IAllergen = sampleWithRequiredData;
        const allergen2: IAllergen = sampleWithPartialData;
        expectedResult = service.addAllergenToCollectionIfMissing([], allergen, allergen2);
        expect(expectedResult).toEqual([allergen, allergen2]);
      });

      it('should accept null and undefined values', () => {
        const allergen: IAllergen = sampleWithRequiredData;
        expectedResult = service.addAllergenToCollectionIfMissing([], null, allergen, undefined);
        expect(expectedResult).toEqual([allergen]);
      });

      it('should return initial array if no Allergen is added', () => {
        const allergenCollection: IAllergen[] = [sampleWithRequiredData];
        expectedResult = service.addAllergenToCollectionIfMissing(allergenCollection, undefined, null);
        expect(expectedResult).toEqual(allergenCollection);
      });
    });

    describe('compareAllergen', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareAllergen(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 12650 };
        const entity2 = null;

        const compareResult1 = service.compareAllergen(entity1, entity2);
        const compareResult2 = service.compareAllergen(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 12650 };
        const entity2 = { id: 55 };

        const compareResult1 = service.compareAllergen(entity1, entity2);
        const compareResult2 = service.compareAllergen(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey matches', () => {
        const entity1 = { id: 12650 };
        const entity2 = { id: 12650 };

        const compareResult1 = service.compareAllergen(entity1, entity2);
        const compareResult2 = service.compareAllergen(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
