import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RestaurantStore } from '../../core/store/restaurant.store';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-page.html',
  styleUrls: ['./menu-page.css'],
})
export class MenuPage implements OnInit {
  protected readonly store = inject(RestaurantStore);
  restaurantMenu = this.store.menu;

  ngOnInit(): void {
    this.store.loadMenu();
  }
}
