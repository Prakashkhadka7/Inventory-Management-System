import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SoldItemPage } from './sold-item.page';

const routes: Routes = [
  {
    path: '',
    component: SoldItemPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SoldItemPageRoutingModule {}
