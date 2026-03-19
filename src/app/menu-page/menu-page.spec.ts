import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuPage } from './menu-page';
import { provideRouter } from '@angular/router';

describe('MenuPage', () => {
  let component: MenuPage;
  let fixture: ComponentFixture<MenuPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuPage],
      providers: [
      provideRouter([])
    ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

   it('should create the menu page', () => {
    const fixture = TestBed.createComponent(MenuPage);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render 4 menu items', () => {
    const fixture = TestBed.createComponent(MenuPage);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('.card');

    expect(cards.length).toBe(4);
  });
});
