import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { RestaurantService } from './restaurant.service';
import { IRestaurantResponse } from '../model/IRestaurantResponse';
import { IMenuResponse } from '../model/IMenuResponse';

describe('RestaurantService', () => {
  let service: RestaurantService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        RestaurantService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(RestaurantService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch restaurant information', () => {
    const mockInfo: IRestaurantResponse = {
      name: 'Test Restaurant',
      address: '123 Test St',
      phone: '555-1234',
      description: 'A great place to test',
      testimonials: []
    };

    service.getRestaurantInformation().subscribe((info) => {
      expect(info).toEqual(mockInfo);
    });

    const req = httpMock.expectOne('http://localhost:3000/restaurant/info');
    expect(req.request.method).toBe('GET');
    req.flush(mockInfo);
  });

  it('should fetch restaurant menu', () => {
    const mockMenu: IMenuResponse[] = [
      { id: 1, name: 'Burger', price: 10 },
      { id: 2, name: 'Pizza', price: 15 },
    ];

    service.getRestaurantMenu().subscribe((menu) => {
      expect(menu.length).toBe(2);
      expect(menu).toEqual(mockMenu);
    });

    const req = httpMock.expectOne('http://localhost:3000/menu');
    expect(req.request.method).toBe('GET');
    req.flush(mockMenu);
  });
});
