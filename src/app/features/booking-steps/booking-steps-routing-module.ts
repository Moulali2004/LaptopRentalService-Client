import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderConfiguration } from './order-configuration/order-configuration';

const routes: Routes = [
  {path: 'order-configuration', component: OrderConfiguration,},
  {path: '', redirectTo: 'order-configuration', pathMatch: 'full'},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BookingStepsRoutingModule {}
