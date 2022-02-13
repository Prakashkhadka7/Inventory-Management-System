import { Component, OnInit } from '@angular/core';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-total-calculations',
  templateUrl: './total-calculations.page.html',
  styleUrls: ['./total-calculations.page.scss'],
})
export class TotalCalculationsPage implements OnInit {
  selectedCode: any;
  date: any;
  submitted: boolean = false;
  itemList: any;
  codeList: any;
  totaloptionSelect: boolean = true;
  totalPrice: any;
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
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  changeSubmitflag() {
    this.submitted = false;
  }
  ionViewDidLeave() {
    this.date = '';
    this.selectedCode = '';
  }

  async calculateTotal() {
    this.submitted = true;
    if (
      this.date == '' ||
      this.date == null ||
      this.date == undefined ||
      this.selectedCode == '' ||
      this.selectedCode == null ||
      this.selectedCode == undefined
    ) {
      this.publicService.scrollintoToError();
      return;
    }
    let tempDate;
    var formattedDate = new Date(`${this.date}`);
    tempDate =
      formattedDate.getFullYear() +
      '/' +
      (formattedDate.getMonth() > 8
        ? formattedDate.getMonth() + 1
        : '0' + (formattedDate.getMonth() + 1)) +
      '/' +
      (formattedDate.getDate() > 9
        ? formattedDate.getDate()
        : '0' + formattedDate.getDate());

    if (this.totaloptionSelect == false) {
      this.publicService.loadingPresent();
      try {
        let res = await this.mainService.getTotalofeachOrder(
          this.selectedCode,
          tempDate
        );
        if (res) {
          this.totalPrice = res;
          this.publicService.presentAlert(
            `The total amount of items sold is Rs.${res}`
          );
        }
        this.publicService.dismiss();
      } catch (error) {
        this.publicService.dismiss();
      }
    }
  }
}
