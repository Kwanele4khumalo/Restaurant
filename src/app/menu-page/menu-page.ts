import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- import CommonModule
import { RestaurantService } from '../../services/restaurant.service';
import { IMenuResponse } from '../../model/IMenuResponse';
import { Subject, takeUntil } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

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
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.restaurantService
      .getRestaurantMenu()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result: IMenuResponse[]) => {
          this.restaurantMenu.set(result);
        },
        error: (err: Error) => {
          console.error('Error:', err);
        },
      });
  }
}
