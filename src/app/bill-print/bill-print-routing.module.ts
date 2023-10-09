import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BillPrintPage } from './bill-print.page';

const routes: Routes = [
  {
    path: '',
    component: BillPrintPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BillPrintPageRoutingModule {}
