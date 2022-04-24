import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NgSelectModule } from '@ng-select/ng-select';
import { NpDatepickerModule } from 'angular-nepali-datepicker';
import { MainHeaderComponent } from './components/main-header/main-header.component';
import { ProfilepopoverComponent } from './components/profilepopover/profilepopover.component';
import { MaterialExampleModule } from './module/material.module';
import { CustomdatePipe } from './pipes/customdate.pipe';
import { SharedRoutingModule } from './shared-routing.module';

@NgModule({
  declarations: [
    ProfilepopoverComponent,
    MainHeaderComponent,
    CustomdatePipe,
    // NepalinumberDirective,
  ],
  imports: [
    CommonModule,
    SharedRoutingModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  exports: [
    ProfilepopoverComponent,
    MainHeaderComponent,
    FormsModule,
    ReactiveFormsModule,
    MaterialExampleModule,
    CustomdatePipe,
    // CustomdatePipe,
    // NpDatepickerModule,
    NpDatepickerModule,

    NgSelectModule,
  ],
})
export class SharedModule {}
