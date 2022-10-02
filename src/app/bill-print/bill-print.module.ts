import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

import { IonicModule } from '@ionic/angular';

import { BillPrintPageRoutingModule } from './bill-print-routing.module';

import { SharedModule } from '../shared/shared.module';
import { BillPrintPage } from './bill-print.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NgSelectModule,
    BillPrintPageRoutingModule,
    SharedModule,
  ],
  declarations: [BillPrintPage],
})
export class BillPrintPageModule {}
