import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SharedModule } from '../shared/shared.module';
import { SoldItemsPageRoutingModule } from './sold-items-routing.module';
import { SoldItemsPage } from './sold-items.page';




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
