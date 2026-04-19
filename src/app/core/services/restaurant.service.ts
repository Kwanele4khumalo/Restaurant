import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IRestaurantResponse } from '../models/restaurant-response';
import { IMenuResponse } from '../models/menu-response';

@Injectable({ providedIn: 'root' })
export class RestaurantService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl;
  private readonly REQUEST_TIMEOUT_MS = 10_000;

  getRestaurantInformation(): Observable<IRestaurantResponse> {
    return this.http
      .get<IRestaurantResponse>(`${this.apiBaseUrl}/restaurant/info`)
      .pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }

  getRestaurantMenu(): Observable<IMenuResponse[]> {
    return this.http
      .get<IMenuResponse[]>(`${this.apiBaseUrl}/menu`)
      .pipe(timeout(this.REQUEST_TIMEOUT_MS));
  }
}
