import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomePage } from './home-page';
import { RestaurantStore } from '../../core/store/restaurant.store';
import { IRestaurantResponse } from '../../core/models/restaurant-response';
import { signal } from '@angular/core';
import { describe, it, expect, beforeEach } from 'vitest';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let mockStore: any;

  const mockInfo: IRestaurantResponse = {
    name: 'Coastal Flame',
    address: '123 Beach Blvd',
    phone: '555-0199',
    description: 'Fresh seafood and coastal favorites.',
    testimonials: [
      { author: 'Jane Doe', content: 'Amazing food and view!' }
    ]
  };

  beforeEach(async () => {
    mockStore = {
      restaurantInfo: signal(mockInfo),
      loadRestaurantInfo: () => {}
    };

    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [
        { provide: RestaurantStore, useValue: mockStore }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display restaurant name', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Coastal Flame');
  });

  it('should display restaurant address and phone', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('123 Beach Blvd');
    expect(compiled.textContent).toContain('555-0199');
  });

  it('should render testimonials', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Jane Doe');
    expect(compiled.textContent).toContain('Amazing food and view!');
  });
});
