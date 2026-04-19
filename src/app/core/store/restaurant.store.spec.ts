import { getTestBed, TestBed } from '@angular/core/testing';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';
import { Observable, of, throwError, delay } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { vi, describe, it, expect, beforeEach, afterEach, beforeAll } from 'vitest';
import { RestaurantStore } from './restaurant.store';
import { RestaurantService } from '../services/restaurant.service';
import { IRestaurantResponse } from '../models/restaurant-response';
import { IMenuResponse } from '../models/menu-response';

type Store = InstanceType<typeof RestaurantStore>;

const INFO_MOCK: IRestaurantResponse = {
  name: 'Coastal Flame',
  address: '123 Beach Blvd',
  phone: '555-0199',
  description: 'Fresh seafood.',
  testimonials: [],
};

const MENU_MOCK: IMenuResponse[] = [{ id: 1, name: 'Tuna', price: 20 }];

const withDelay = <T>(data: T, ms: number): Observable<T> => of(data).pipe(delay(ms));
const withError = (err: unknown): Observable<any> => throwError(() => err);

const configureStore = (
  infoSource: Observable<IRestaurantResponse> = of(INFO_MOCK),
  menuSource: Observable<IMenuResponse[]> = of(MENU_MOCK)
): Store => {
  TestBed.configureTestingModule({
    providers: [
      RestaurantStore,
      {
        provide: RestaurantService,
        useValue: {
          getRestaurantInformation: () => infoSource,
          getRestaurantMenu: () => menuSource,
        },
      },
    ],
  });
  return TestBed.inject(RestaurantStore);
};

describe('RestaurantStore', () => {
  beforeAll(() => {
    const testBed = getTestBed();
    if (!testBed.platform) {
      TestBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
    }
  });
  describe('initial state', () => {
    let store: Store;
    beforeEach(() => (store = configureStore()));
    afterEach(() => {
      TestBed.resetTestingModule();
    });

    it('restaurantInfo is null', () => expect(store.restaurantInfo()).toBeNull());
    it('menu is null', () => expect(store.menu()).toBeNull());
    it('isLoading is false', () => expect(store.isLoading()).toBe(false));
    it('error is null', () => expect(store.error()).toBeNull());
  });

  describe('loadRestaurantInfo() — success', () => {
    let store: Store;

    beforeEach(() => {
      vi.useFakeTimers();
      store = configureStore(withDelay(INFO_MOCK, 200));
    });

    afterEach(() => {
      TestBed.resetTestingModule();
      vi.useRealTimers();
    });

    it('sets isLoading to true while fetching', async () => {
      store.loadRestaurantInfo();
      expect(store.isLoading()).toBe(true);
      await vi.advanceTimersByTimeAsync(200);
    });

    it('populates restaurantInfo after the response arrives', async () => {
      store.loadRestaurantInfo();
      await vi.advanceTimersByTimeAsync(200);
      expect(store.restaurantInfo()).toEqual(INFO_MOCK);
    });

    it('sets isLoading to false after success', async () => {
      store.loadRestaurantInfo();
      await vi.advanceTimersByTimeAsync(200);
      expect(store.isLoading()).toBe(false);
    });
  });

  describe('loadMenu() — success', () => {
    let store: Store;

    beforeEach(() => {
      vi.useFakeTimers();
      store = configureStore(undefined, withDelay(MENU_MOCK, 200));
    });

    afterEach(() => {
      TestBed.resetTestingModule();
      vi.useRealTimers();
    });

    it('sets isLoading to true while fetching', async () => {
      store.loadMenu();
      expect(store.isLoading()).toBe(true);
      await vi.advanceTimersByTimeAsync(200);
    });

    it('populates menu after the response arrives', async () => {
      store.loadMenu();
      await vi.advanceTimersByTimeAsync(200);
      expect(store.menu()).toEqual(MENU_MOCK);
    });
  });

  describe('idempotency', () => {
    afterEach(() => {
      TestBed.resetTestingModule();
      vi.useRealTimers();
    });
    it('does not fetch restaurantInfo again if already set', async () => {
      vi.useFakeTimers();
      const store = configureStore(withDelay(INFO_MOCK, 200));
      store.loadRestaurantInfo();
      await vi.advanceTimersByTimeAsync(200);
      
      store.loadRestaurantInfo();
      expect(store.isLoading()).toBe(false);
    });
  });

  describe('loadRestaurantInfo() — error: HttpErrorResponse', () => {
    const httpError = new HttpErrorResponse({ status: 500, statusText: 'Internal Server Error' });
    let store: Store;
    beforeEach(() => (store = configureStore(withError(httpError))));
    afterEach(() => {
      TestBed.resetTestingModule();
    });

    it('sets the error message from HttpErrorResponse', () => {
      store.loadRestaurantInfo();
      expect(store.error()).toBe(httpError.message);
    });

    it('sets isLoading to false', () => {
      store.loadRestaurantInfo();
      expect(store.isLoading()).toBe(false);
    });
  });

  describe('loadMenu() — error: plain string', () => {
    let store: Store;
    beforeEach(() => (store = configureStore(undefined, withError('API Failure'))));
    afterEach(() => {
      TestBed.resetTestingModule();
    });

    it('sets the generic error message for non-Error throwables', () => {
      store.loadMenu();
      expect(store.error()).toBe('Failed to load menu');
    });
  });
});
