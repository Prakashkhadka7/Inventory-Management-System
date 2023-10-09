import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StockItemsPageRoutingModule } from './stock-items-routing.module';

import { StockItemsPage } from './stock-items.page';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    SharedModule,
    NgxDatatableModule,
    NgSelectModule,
    StockItemsPageRoutingModule
  ],
  declarations: [StockItemsPage]
})
export class StockItemsPageModule {}
