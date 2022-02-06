import { NgModule } from '@angular/core';
import { DatepickerComponent } from './datepicker/datepicker.component';
import { ToNpPipe } from './datepicker/to-np.pipe';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [DatepickerComponent, ToNpPipe],
  imports: [CommonModule, OverlayModule, FormsModule],
  exports: [DatepickerComponent]
})
export class NpDatepickerModule { }
