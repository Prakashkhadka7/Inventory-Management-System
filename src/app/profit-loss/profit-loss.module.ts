import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';
import { ProfitLossPageRoutingModule } from './profit-loss-routing.module';
import { ProfitLossPage } from './profit-loss.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ProfitLossPageRoutingModule,
  ],
  declarations: [ProfitLossPage],
})
export class ProfitLossPageModule {}
