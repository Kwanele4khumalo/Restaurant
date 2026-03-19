import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- import CommonModule
import { RestaurantService } from '../../services/restaurant.service';
import { IMenuResponse } from '../../model/IMenuResponse';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-page.html',
  styleUrls: ['./menu-page.css'],
})
export class MenuPage {
  restaurantService = inject(RestaurantService);
  restaurantMenu = signal<IMenuResponse[] | null>(null);

  ngOnInit(): void {
    this.restaurantService.getRestaurantMenu().subscribe((result) => {
      this.restaurantMenu.set(result);
    });
  }
}
