import { Component, OnInit } from '@angular/core';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-profit-loss',
  templateUrl: './profit-loss.page.html',
  styleUrls: ['./profit-loss.page.scss'],
})
export class ProfitLossPage implements OnInit {
  summaryList: any;
  submitted: boolean = false;
  dateTo: any;
  dateFrom: string;
  showPage: boolean = false;
  resultSummaryList: Array<any> = [];
  isresponseEmpty: boolean = false;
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
      let res = await this.mainService.getProfitLossDetailsFromTo(
        tempdateFrom,
        tempdateTo
      );
      if (res) {
        this.summaryList = res.body.accounting;
        console.log(this);
        if (res.body.length === 0) {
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
}
