import { Component, signal, computed, inject, DestroyRef } from '@angular/core';
import { RestaurantService } from '../../services/restaurant.service';
import { IRestaurantResponse } from '../../model/IRestaurantResponse';
import { CommonModule } from '@angular/common';
import { pipe, Subject, takeUntil } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  private readonly destroyRef = inject(DestroyRef);
  restaurantService = inject(RestaurantService);
  restaurantInfo = signal<IRestaurantResponse | null>(null);

  ngOnInit(): void {
    this.restaurantService
      .getRestaurantInformation()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result: IRestaurantResponse) => {
          this.restaurantInfo.set(result);
        },
        error: (err: Error) => {
          console.error('Error:', err);
        },
      });
  }
}
