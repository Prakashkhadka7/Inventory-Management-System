import { Component, OnInit } from '@angular/core';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-total-calculations',
  templateUrl: './total-calculations.page.html',
  styleUrls: ['./total-calculations.page.scss'],
})
export class TotalCalculationsPage implements OnInit {
  selectedItemId: any;
  date: any;
  submitted: boolean = false;
  itemList: any;
  codeList: any;
  totaloptionSelect: boolean = true;
  constructor(
    public publicService: PublicService,
    private mainService: MainService
  ) {}

  ngOnInit() {}

  onCustomerSelect(event: any) {}

  async ionViewDidEnter() {
    await this.getCodeList();
  }

  async getCodeList() {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getItemsCreated(
        '',
        'asc',
        'name',
        0,
        1,
        ''
      );
      if (res) {
        this.codeList = res.body;
      }
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  changeSubmitflag() {
    this.submitted = false;
  }

  calculateTotal() {
    this.submitted = true;
    if (
      this.date == '' ||
      this.date == null ||
      this.date == undefined ||
      this.selectedItemId == '' ||
      this.selectedItemId == null ||
      this.selectedItemId == undefined
    ) {
      this.publicService.scrollintoToError();
      return;
    }
    this.publicService.loadingPresent();
    try {
    } catch (error) {
      this.publicService.dismiss();
    }
  }
}
