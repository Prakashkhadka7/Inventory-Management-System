import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DuekhaatasPageRoutingModule } from './duekhaatas-routing.module';

import { DuekhaatasPage } from './duekhaatas.page';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DuekhaatasPageRoutingModule,
    SharedModule,
    NgxDatatableModule,
    NgSelectModule
  ],
  declarations: [DuekhaatasPage]
})
export class DuekhaatasPageModule {}
