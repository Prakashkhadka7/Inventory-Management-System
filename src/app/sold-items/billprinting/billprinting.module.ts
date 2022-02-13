import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NgSelectModule } from '@ng-select/ng-select';
import { SharedModule } from 'src/app/shared/shared.module';
import { BillprintingPageRoutingModule } from './billprinting-routing.module';
import { BillprintingPage } from './billprinting.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BillprintingPageRoutingModule,
    SharedModule,
    NgSelectModule,
    ReactiveFormsModule,
  ],
  declarations: [BillprintingPage],
})
export class BillprintingPageModule {}
