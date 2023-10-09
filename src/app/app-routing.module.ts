import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './_helpers/authguard';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () =>
      import('./auth/login/login.module').then((m) => m.LoginPageModule),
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
    canActivate: [AuthGuard],
  },
  {
    path: 'customers',
    loadChildren: () =>
      import('./customers/customers.module').then((m) => m.CustomersPageModule),
    canActivate: [AuthGuard],
  },
  {
    path: 'solditem/:id',
    loadChildren: () =>
      import('./sold-items/sold-item/sold-item.module').then(
        (m) => m.SoldItemPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'solditems',
    loadChildren: () =>
      import('./sold-items/sold-items.module').then(
        (m) => m.SoldItemsPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'duekhaatas',
    loadChildren: () =>
      import('./duekhaatas/duekhaatas.module').then(
        (m) => m.DuekhaatasPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'duekhaata',
    loadChildren: () =>
      import('./duekhaatas/duekhaata/duekhaata.module').then(
        (m) => m.DuekhaataPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'suppliers',
    loadChildren: () =>
      import('./suppliers/suppliers.module').then((m) => m.SuppliersPageModule),
    canActivate: [AuthGuard],
  },
  {
    path: 'supplier/:id',
    loadChildren: () =>
      import('./suppliers/supplier/supplier.module').then(
        (m) => m.SupplierPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'total-calculations',
    loadChildren: () =>
      import('./total-calculations/total-calculations.module').then(
        (m) => m.TotalCalculationsPageModule
      ),
    canActivate: [AuthGuard],
  },
  // {
  //   path: 'dashboard',
  //   loadChildren: () =>
  //     import('./dashboard/dashboard.module').then((m) => m.DashboardPageModule),
  // },
  {
    path: 'billprint',
    loadChildren: () =>
      import('./bill-print/bill-print.module').then(
        (m) => m.BillPrintPageModule
      ),
    canActivate: [AuthGuard],
  },
  {
    path: 'summary',
    loadChildren: () =>
      import('./summary/summary.module').then((m) => m.SummaryPageModule),
    canActivate: [AuthGuard],
  },
  {
    path: 'profit-loss',
    loadChildren: () =>
      import('./profit-loss/profit-loss.module').then(
        (m) => m.ProfitLossPageModule
      ),
  },
  {
    path: 'bill-print',
    loadChildren: () =>
      import('./bill-print/bill-print.module').then(
        (m) => m.BillPrintPageModule
      ),
  },
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      onSameUrlNavigation: 'reload',
      initialNavigation: 'enabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
