import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SoldItemPageRoutingModule } from './sold-item-routing.module';

import { SoldItemPage } from './sold-item.page';
import { NgSelectModule } from '@ng-select/ng-select';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SoldItemPageRoutingModule,
    SharedModule,
    NgSelectModule,
    ReactiveFormsModule,
  ],
  declarations: [SoldItemPage],
})
export class SoldItemPageModule {}
