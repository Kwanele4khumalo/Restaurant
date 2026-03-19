import { Component, signal, computed, inject } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { IRestaurantResponse } from '../../model/IRestaurantResponse';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  restaurantService = inject(RestaurantService);
  restaurantInfo = signal<IRestaurantResponse | null>(null);

  ngOnInit(): void {
    this.restaurantService.getRestaurantInformation().subscribe((result) => {
      this.restaurantInfo.set(result);
    });
  }
}
