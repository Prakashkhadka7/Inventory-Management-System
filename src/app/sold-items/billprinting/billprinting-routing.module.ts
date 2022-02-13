import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BillprintingPage } from './billprinting.page';

const routes: Routes = [
  {
    path: '',
    component: BillprintingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BillprintingPageRoutingModule {}
