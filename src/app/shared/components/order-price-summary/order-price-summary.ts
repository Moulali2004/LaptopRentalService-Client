import { Component } from '@angular/core';

@Component({
  selector: 'app-order-price-summary',
  imports: [],
  templateUrl: './order-price-summary.html',
  styleUrl: './order-price-summary.scss',
})
export class OrderPriceSummary {
  public durationPrice: number = 0;
  calculateDurationPrice(daysDiff: number, pricePerDay: number): void {
    this.durationPrice = daysDiff * pricePerDay;
  }
}
