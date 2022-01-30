import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StockItemPageRoutingModule } from './stock-item-routing.module';

import { StockItemPage } from './stock-item.page';
import { SharedModule } from '../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StockItemPageRoutingModule,
    SharedModule,
    NgSelectModule
,ReactiveFormsModule  ],
  declarations: [StockItemPage]
})
export class StockItemPageModule {}
