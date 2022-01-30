import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DuekhaataPageRoutingModule } from './duekhaata-routing.module';

import { DuekhaataPage } from './duekhaata.page';
import { SharedModule } from '../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DuekhaataPageRoutingModule,
    SharedModule,
    NgSelectModule,
    ReactiveFormsModule,
  ],
  declarations: [DuekhaataPage]
})
export class DuekhaataPageModule {}
