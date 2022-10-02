import { Component, OnInit } from '@angular/core';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-bill-print',
  templateUrl: './bill-print.page.html',
  styleUrls: ['./bill-print.page.scss'],
})
export class BillPrintPage implements OnInit {
  selectedCode: any;
  date: any;
  submitted: boolean = false;
  itemList: any;
  codeList: any;
  totaloptionSelect: boolean = true;
  totalPrice: any;
  summaryData: any = [];
  customerList: any = [];
  billList: any = [];
  customerSelected: boolean = false;
  selectedCustomerId: any;
  selectedBillId: any;
  showPage: boolean;
  selectedCustomerName: string = '';
  constructor(
    public publicService: PublicService,
    private mainService: MainService
  ) {}
  ngOnInit() {}

  async ionViewDidEnter() {
    this.getCustomerList();
    this.showPage = true;
  }

  ionViewDidLeave() {
    this.date = '';
    this.selectedCode = '';
    this.customerSelected = null;
    this.selectedBillId = '';
  }

  async getCustomerList() {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getCustomersList(
        '',
        'asc',
        'firstname',
        0,
        1,
        ''
      );
      if (res) {
        this.customerList = res.body;
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  onCustomerSelect(event) {
    this.selectedCustomerName = event.fullname;
  }

  printSummary(action) {
    this.mainService
      .getPDF(this.selectedCustomerId, this.date)
      .subscribe((data) => {
        const linkSource = 'data:application/octet-stream;base64,' + data;
        const downloadLink = document.createElement('a');
        const fileName = this.selectedCustomerName + 'bill.pdf';

        downloadLink.href = linkSource;
        downloadLink.download = fileName;
        downloadLink.click();
      });
  }
}
