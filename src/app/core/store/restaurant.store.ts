import { computed, inject } from '@angular/core';
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, filter, finalize, of, pipe, switchMap, tap } from 'rxjs';

import { RestaurantService } from '../services/restaurant.service';
import { IRestaurantResponse } from '../models/restaurant-response';
import { IMenuResponse } from '../models/menu-response';

interface RestaurantState {
  restaurantInfo: IRestaurantResponse | null;
  menu: IMenuResponse[] | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: RestaurantState = {
  restaurantInfo: null,
  menu: null,
  isLoading: false,
  error: null,
};

export const RestaurantStore = signalStore(
  { providedIn: 'root' },

  withState(initialState),

  withComputed(({ restaurantInfo, menu }) => ({
    testimonials: computed(() => restaurantInfo()?.testimonials ?? []),
    menuCount: computed(() => menu()?.length ?? 0),
  })),

  withMethods((store, restaurantService = inject(RestaurantService)) => ({
    loadRestaurantInfo: rxMethod<void>(
      pipe(
        filter(() => store.restaurantInfo() === null),
        tap(() => patchState(store, { isLoading: true, error: null })),

        switchMap(() =>
          restaurantService.getRestaurantInformation().pipe(
            tap((info: IRestaurantResponse) => patchState(store, { restaurantInfo: info })),

            catchError((err: unknown) => {
              patchState(store, {
                error:
                  err instanceof HttpErrorResponse
                    ? err.message
                    : err instanceof Error
                      ? err.message
                      : 'Failed to load restaurant information',
              });

              return of(null);
            }),

            finalize(() => patchState(store, { isLoading: false })),
          ),
        ),
      ),
    ),

    loadMenu: rxMethod<void>(
      pipe(
        filter(() => store.menu() === null),
        tap(() => patchState(store, { isLoading: true, error: null })),

        switchMap(() =>
          restaurantService.getRestaurantMenu().pipe(
            tap((menu: IMenuResponse[]) => patchState(store, { menu })),

            catchError((err: unknown) => {
              patchState(store, {
                error:
                  err instanceof HttpErrorResponse
                    ? err.message
                    : err instanceof Error
                      ? err.message
                      : 'Failed to load menu',
              });

              return of(null);
            }),

            finalize(() => patchState(store, { isLoading: false })),
          ),
        ),
      ),
    ),
  })),
);
