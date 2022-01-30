import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './_helpers/authguard';
import { SoldItemsPageModule } from './sold-items/sold-items.module';
import { SupplierPageModule } from './suppliers/supplier/supplier.module';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () =>
      import('./auth/login/login.module').then((m) => m.LoginModule),
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((m) => m.DashboardModule),
    canActivate: [AuthGuard],
  },
  {
    path: 'stockitems',
    loadChildren: () =>
      import('./stock-items/stock-items.module').then(
        (m) => m.StockItemsPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'stockitem/:id',
    loadChildren: () =>
      import('./stock-items/stock-item/stock-item.module').then(
        (m) => m.StockItemPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'customers',
    loadChildren: () =>
      import('./customers/customers.module').then((m) => m.CustomersPageModule),
  },
  {
    path: 'solditem/:id',
    loadChildren: () =>
      import('./sold-items/sold-item/sold-item.module').then(
        (m) => m.SoldItemPageModule
      ),
  },
  {
    path: 'solditems',
    loadChildren: () =>
      import('./sold-items/sold-items.module').then(
        (m) => m.SoldItemsPageModule
      ),
  },
  {
    path: 'duekhaatas',
    loadChildren: () => import('./duekhaatas/duekhaatas.module').then( m => m.DuekhaatasPageModule)
  },
  {
    path: 'duekhaata/:id',
    loadChildren: () => import('./duekhaatas/duekhaata/duekhaata.module').then( m => m.DuekhaataPageModule)
  },
  {
    path: 'suppliers',
    loadChildren: () => import('./suppliers/suppliers.module').then( m => m.SuppliersPageModule)
  },
  {
    path: 'supplier/:id',
    loadChildren: () => import('./suppliers/supplier/supplier.module').then( m => m.SupplierPageModule)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
