import { Component, OnInit } from '@angular/core';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.page.html',
  styleUrls: ['./summary.page.scss'],
})
export class SummaryPage implements OnInit {
  summaryList: Array<any> = [];
  submitted: boolean = false;
  dateTo: string = '';
  dateFrom: string = '';
  showPage: boolean = false;
  resultSummaryList: Array<any> = [];
  isresponseEmpty: boolean = false;
  orderSummaryList: Array<any> = [];
  constructor(
    public publicService: PublicService,
    private mainService: MainService
  ) {}

  ngOnInit() {}

  async ionViewDidEnter() {
    // this.getCustomerList();
    this.showPage = true;
  }

  ionViewCanLeave() {
    this.dateFrom = '';
    this.dateTo = '';
  }

  async calculateSummary() {
    let tempdateFrom = this.publicService.dateConverter(this.dateFrom);
    let tempdateTo = this.publicService.dateConverter(this.dateTo);

    this.submitted = true;
    // this.dateFrom = `${this.dateFrom.year}`
    if (!this.dateFrom || !this.dateTo) {
      return;
    }
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getSummaryDetailsFromTo(
        tempdateFrom,
        tempdateTo
      );
      if (res) {
        this.summaryList = res.body.summary;
        if (res.summaryList.length === 0) {
          this.isresponseEmpty = true;
        }
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  clicked(event) {
    // console.log(event);
  }

  calculateTotal(): number {
    let totalSum = 0;
  
    for (const keyValue of Object.values(this.summaryList)) {
      if (keyValue.total) {
        totalSum += parseFloat(keyValue.total.toString());
      }
    }
  
    return totalSum;
  }
  
  async orderSummary() {
    let tempdateFrom = this.publicService.dateConverter(this.dateFrom);
    let tempdateTo = this.publicService.dateConverter(this.dateTo);

    this.submitted = true;
    // this.dateFrom = `${this.dateFrom.year}`
    if (!this.dateFrom || !this.dateTo) {
      return;
    }
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getOrderSummaryFromTo(
        tempdateFrom,
        tempdateTo
      );
      if (res) {
        this.orderSummaryList = res.body;
        if (res.body.length === 0) {
          this.isresponseEmpty = true;
        }
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }
}
