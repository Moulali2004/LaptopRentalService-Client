import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ActiveLaptop, LaptopDetailsResponse } from '../../../models/laptop.models';
import { Laptop } from '../../../core/services/laptop';
import { DatePickerModule } from 'primeng/datepicker';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { OrderPriceSummary } from '../../../shared/components/order-price-summary/order-price-summary';

@Component({
  selector: 'app-order-configuration',
  imports: [DatePickerModule, Button, FormsModule, OrderPriceSummary],
  templateUrl: './order-configuration.html',
  styleUrl: './order-configuration.scss',
})
export class OrderConfiguration {

  public route = inject(ActivatedRoute);
  private laptopService = inject(Laptop);
  private cdr = inject(ChangeDetectorRef);

  public lapId: string | null = null;
  public laptopDetails: ActiveLaptop | null = null;
  public pickupDate: Date | null = null;
  public returnDate: Date | null = null;


  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.lapId = params['laptopId'];
    });

    if(this.lapId) {
      this.getLaptopById(this.lapId);
    }
  }

  getLaptopById(id: string) {
    this.laptopService.getLaptopById(id).subscribe((response: LaptopDetailsResponse) => {
      this.laptopDetails = response.laptop;
      this.cdr.detectChanges();
    });
  }

  selectedQuickDuration(days: number) {
    if (this.pickupDate) {
      const newReturnDate = new Date(this.pickupDate);
      newReturnDate.setDate(newReturnDate.getDate() + days);
      this.returnDate = newReturnDate;
      const daysDiff = Math.ceil((this.returnDate.getTime() - this.pickupDate.getTime()) / (1000 * 3600 * 24));
      if(this.laptopDetails) {
        const pricePerDay = this.laptopDetails.pricePerDay;
        OrderPriceSummary.prototype.calculateDurationPrice(daysDiff, pricePerDay);
      }
    }
  }
}
