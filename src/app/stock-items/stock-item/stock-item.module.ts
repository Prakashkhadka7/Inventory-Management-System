import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NgSelectModule } from '@ng-select/ng-select';
import { SharedModule } from '../../shared/shared.module';
import { StockItemPageRoutingModule } from './stock-item-routing.module';
import { StockItemPage } from './stock-item.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StockItemPageRoutingModule,
    SharedModule,
    NgSelectModule,
    ReactiveFormsModule,
  ],
  declarations: [StockItemPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class StockItemPageModule {}
