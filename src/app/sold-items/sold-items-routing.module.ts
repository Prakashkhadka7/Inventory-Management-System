import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SoldItemsPage } from './sold-items.page';

const routes: Routes = [
  {
    path: '',
    component: SoldItemsPage,
  },
  {
    path: 'sold-item',
    loadChildren: () =>
      import('./sold-item/sold-item.module').then((m) => m.SoldItemPageModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SoldItemsPageRoutingModule {}
