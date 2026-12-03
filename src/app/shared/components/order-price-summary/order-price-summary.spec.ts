import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderPriceSummary } from './order-price-summary';

describe('OrderPriceSummary', () => {
  let component: OrderPriceSummary;
  let fixture: ComponentFixture<OrderPriceSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderPriceSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderPriceSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
