import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './_helpers/authguard';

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
      import('./dashboard/dashboard.module').then((m) => m.DashboardPageModule),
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
    path: 'customer/:id',
    loadChildren: () =>
      import('./customers/customer/customer.module').then(
        (m) => m.CustomerPageModule
      ),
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
    loadChildren: () =>
      import('./duekhaatas/duekhaatas.module').then(
        (m) => m.DuekhaatasPageModule
      ),
  },
  {
    path: 'duekhaata/:id',
    loadChildren: () =>
      import('./duekhaatas/duekhaata/duekhaata.module').then(
        (m) => m.DuekhaataPageModule
      ),
  },
  {
    path: 'suppliers',
    loadChildren: () =>
      import('./suppliers/suppliers.module').then((m) => m.SuppliersPageModule),
  },
  {
    path: 'supplier/:id',
    loadChildren: () =>
      import('./suppliers/supplier/supplier.module').then(
        (m) => m.SupplierPageModule
      ),
  },
  {
    path: 'total-calculations',
    loadChildren: () =>
      import('./total-calculations/total-calculations.module').then(
        (m) => m.TotalCalculationsPageModule
      ),
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((m) => m.DashboardPageModule),
  },
  {
    path: 'billprinting',
    loadChildren: () =>
      import('./sold-items/billprinting/billprinting.module').then(
        (m) => m.BillprintingPageModule
      ),
  },
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
