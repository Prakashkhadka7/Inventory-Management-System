import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DuekhaatasPage } from './duekhaatas.page';

const routes: Routes = [
  {
    path: '',
    component: DuekhaatasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DuekhaatasPageRoutingModule {}
