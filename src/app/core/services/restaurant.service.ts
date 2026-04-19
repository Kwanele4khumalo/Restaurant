import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { IRestaurantResponse } from '../model/restaurant-response';
import { IMenuResponse } from '../model/menu-response';

@Injectable({
  providedIn: 'root',
})
export class RestaurantService {
  http = inject(HttpClient);
  readonly apiUrl = signal('http://localhost:3000');

  getRestaurantInformation(): Observable<IRestaurantResponse> {
    return this.http.get<IRestaurantResponse>(this.apiUrl() + '/restaurant/info');
  }

  getRestaurantMenu(): Observable<IMenuResponse[]> {
    return this.http.get<IMenuResponse[]>(this.apiUrl() + '/menu');
  }
}
