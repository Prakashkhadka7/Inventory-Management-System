import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TotalCalculationsPage } from './total-calculations.page';

const routes: Routes = [
  {
    path: '',
    component: TotalCalculationsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TotalCalculationsPageRoutingModule {}
