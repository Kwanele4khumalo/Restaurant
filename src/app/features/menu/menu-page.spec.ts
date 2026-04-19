import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuPage } from './menu-page';
import { RestaurantStore } from '../../core/store/restaurant.store';
import { IMenuResponse } from '../../core/models/menu-response';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { describe, it, expect, beforeEach } from 'vitest';

describe('MenuPage', () => {
  let component: MenuPage;
  let fixture: ComponentFixture<MenuPage>;
  let mockStore: any;

  const mockMenu: IMenuResponse[] = [
    { id: 1, name: 'Tuna Steak', price: 28 },
    { id: 2, name: 'Lobster Bisque', price: 14 },
    { id: 3, name: 'Grilled Octopus', price: 19 },
    { id: 4, name: 'Sea Bass', price: 32 },
  ];

  beforeEach(async () => {
    mockStore = {
      menu: signal(mockMenu),
      loadMenu: () => {}
    };

    await TestBed.configureTestingModule({
      imports: [MenuPage],
      providers: [
        { provide: RestaurantStore, useValue: mockStore },
        provideRouter([])
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the menu page', () => {
    expect(component).toBeTruthy();
  });

  it('should render 4 menu items', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('.card');
    expect(cards.length).toBe(mockMenu.length);
  });

  it('should display item names and prices', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Tuna Steak');
    expect(compiled.textContent).toContain('$28');
    expect(compiled.textContent).toContain('Sea Bass');
    expect(compiled.textContent).toContain('$32');
  });
});
