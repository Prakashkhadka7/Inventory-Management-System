import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SoldItemsPageRoutingModule } from './sold-items-routing.module';

import { SoldItemsPage } from './sold-items.page';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SoldItemsPageRoutingModule,
    SharedModule,
    NgxDatatableModule,
    NgSelectModule,
  ],
  declarations: [SoldItemsPage]
})
export class SoldItemsPageModule {}
