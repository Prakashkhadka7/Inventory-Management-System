import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { ProfilepopoverComponent } from './components/profilepopover/profilepopover.component';

@NgModule({
  declarations: [ProfilepopoverComponent],
  imports: [CommonModule, SharedRoutingModule, IonicModule],
  exports: [ProfilepopoverComponent],
})
export class SharedModule {}
