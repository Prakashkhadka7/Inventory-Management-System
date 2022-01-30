import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing.module';
import { ProfilepopoverComponent } from './components/profilepopover/profilepopover.component';
import { MainHeaderComponent } from './components/main-header/main-header.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialExampleModule } from './module/material.module';

@NgModule({
  declarations: [ProfilepopoverComponent, MainHeaderComponent],
  imports: [CommonModule, SharedRoutingModule, IonicModule,FormsModule,
    ReactiveFormsModule],
  exports: [ProfilepopoverComponent, MainHeaderComponent,FormsModule,
    ReactiveFormsModule,MaterialExampleModule],
})
export class SharedModule {}
