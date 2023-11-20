import { Component, OnInit } from '@angular/core';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-bill-print',
  templateUrl: './bill-print.page.html',
  styleUrls: ['./bill-print.page.scss'],
})
export class BillPrintPage implements OnInit {
  date: any;
  submitted: boolean = false;
  itemList: any;
  codeList: any;
  totaloptionSelect: boolean = true;
  totalPrice: any;
  summaryData: any = [];
  customerList: any = [];
  customerSelected: boolean = false;
  selectedCustomerId: any;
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
    this.customerSelected = null;
  }

  async getCustomerList() {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getCustomersList(
        '',
        'asc',
        'id',
        0,
        1,
        ''
      );
      if (res) {
        this.customerList = res.body.customers.data;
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
    console.log(this.date);
    if (
      this.date == '' ||
      this.date == null ||
      this.date == undefined ||
      this.selectedCustomerId == '' ||
      this.selectedCustomerId == null ||
      this.selectedCustomerId == undefined
    ) {
      this.publicService.scrollintoToError();
      return;
    }
    // let tempDate;
    // var formattedDate = new Date(`${this.date}`);
    // tempDate =
    //   formattedDate.getFullYear() +
    //   '/' +
    //   (formattedDate.getMonth() > 8
    //     ? formattedDate.getMonth() + 1
    //     : '0' + (formattedDate.getMonth() + 1)) +
    //   '/' +
    //   (formattedDate.getDate() > 9
    //     ? formattedDate.getDate()
    //     : '0' + formattedDate.getDate());
    this.mainService
    .getPDF(
      this.selectedCustomerId,
      this.publicService.dateConverter(this.date)
    )
    .subscribe((data) => {
      if (data) {
        const pdfContent = 'data:application/pdf;base64,' + data;
  
        // Open a new window or tab with the PDF content
        const newWindow = window.open();
        if (newWindow) {
          newWindow.document.write('<iframe width="100%" height="100%" src="' + pdfContent + '"></iframe>');
        } else {
          console.error('Failed to open a new window or tab.');
        }
      }
    });
  
  }
}
