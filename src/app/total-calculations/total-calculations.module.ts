import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SharedModule } from '../shared/shared.module';
import { TotalCalculationsPageRoutingModule } from './total-calculations-routing.module';
import { TotalCalculationsPage } from './total-calculations.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TotalCalculationsPageRoutingModule,
    SharedModule,
    NgxDatatableModule,
    NgSelectModule,
  ],
  declarations: [TotalCalculationsPage],
})
export class TotalCalculationsPageModule {}
