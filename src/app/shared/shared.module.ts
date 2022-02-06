import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MainHeaderComponent } from './components/main-header/main-header.component';
import { ProfilepopoverComponent } from './components/profilepopover/profilepopover.component';
import { NpDatepickerModule } from './directive/custom-nepali-date-picker/angular-nepali-datepicker.module';
import { NepalinumberDirective } from './directive/nepalinumber.directive';
import { MaterialExampleModule } from './module/material.module';
import { CustomdatePipe } from './pipes/customdate.pipe';
import { SharedRoutingModule } from './shared-routing.module';

@NgModule({
  declarations: [
    ProfilepopoverComponent,
    MainHeaderComponent,
    CustomdatePipe,
    NepalinumberDirective,
  ],
  imports: [
    CommonModule,
    SharedRoutingModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    NpDatepickerModule,
  ],
  exports: [
    ProfilepopoverComponent,
    MainHeaderComponent,
    FormsModule,
    ReactiveFormsModule,
    MaterialExampleModule,
    CustomdatePipe,
    NpDatepickerModule,
  ],
})
export class SharedModule {}
