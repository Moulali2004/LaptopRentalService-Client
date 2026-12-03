import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookingStepsRoutingModule } from './booking-steps-routing-module';
import { OrderConfiguration } from './order-configuration/order-configuration';

@NgModule({
  declarations: [],
  imports: [CommonModule, BookingStepsRoutingModule, OrderConfiguration],
})
export class BookingStepsModule {}
