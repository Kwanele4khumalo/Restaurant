import { Component, inject, OnInit } from '@angular/core';
import { RestaurantStore } from '../../core/store/restaurant.store';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit {
  protected readonly store = inject(RestaurantStore);
  restaurantInfo = this.store.restaurantInfo;

  ngOnInit(): void {
    this.store.loadRestaurantInfo();
  }
}
