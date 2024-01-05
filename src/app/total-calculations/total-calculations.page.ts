import { Component, OnInit } from '@angular/core';
import NepaliDate from 'nepali-date-converter';
// import pdfMake from 'pdfmake/build/pdfmake';
// import pdfFonts from 'pdfmake/build/vfs_fonts';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';
// pdfMake.vfs = pdfFonts.pdfMake.vfs;
@Component({
  selector: 'app-total-calculations',
  templateUrl: './total-calculations.page.html',
  styleUrls: ['./total-calculations.page.scss'],
})
export class TotalCalculationsPage implements OnInit {
  selectedCode: any;
  dateFrom: any;
  dateTo: any;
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
  summaryList: any[] = [];
  constructor(
    public publicService: PublicService,
    private mainService: MainService
  ) {}

  ngOnInit() {}

  async ionViewDidEnter() {
    this.getCustomerList();
    await this.getCodeList();
    this.showPage = true;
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
    this.dateFrom = '';
    this.selectedCode = '';
    this.customerSelected = null;
    this.selectedBillId = '';
  }

  async calculateTotal() {
    this.submitted = true;
    if (
      this.dateFrom == '' ||
      this.dateFrom == null ||
      this.dateFrom == undefined ||
      this.selectedCode == '' ||
      this.selectedCode == null ||
      this.selectedCode == undefined
    ) {
      this.publicService.scrollintoToError();
      return;
    }
    // let tempDate;
    // var formattedDate = new Date(`${this.dateFrom}`);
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

    if (this.totaloptionSelect == false) {
      this.publicService.loadingPresent();
      try {
        let res = await this.mainService.getTotalofeachOrder(
          this.selectedCode,
          this.publicService.dateConverter(this.dateFrom)
        );
        // if (res) {
        this.totalPrice = res;
        this.publicService.presentAlert(
          `The total quantity of  items sold is  ${res}`
        );
        // }
        this.publicService.dismiss();
      } catch (error) {
        this.publicService.dismiss();
      }
    }
  }
  totalPay: number = 0;

  calculateTotalPay(): number {
    if (!this.summaryList || !Array.isArray(this.summaryList)) {
      console.error('Invalid summaryList');
      return 0;
    }
  
    const totalPay: number = this.summaryList.reduce((total, summary) =>
      total + (summary.items ? summary.items.reduce((sum, item) =>
        sum + (item.total_amount ? parseFloat(item.total_amount) : 0), 0) : 0), 0);
  
    return parseFloat(totalPay.toFixed(2)); // Adjust the number of decimal places as needed
  }
  
  
  

  
  async getCustomerList() {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getCustomersList(
        '',
        'asc',
        'first_name',
        0,
        1,
        ''
      );
      if (res) {
        this.customerList = res?.body?.customers?.data;
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  async getSummaryList(){
    this.publicService.loadingPresent();
    try {
      let customer_id = this.selectedCustomerId;
      let res = await this.mainService.getSummaryByCustomer(customer_id,this.publicService.dateConverter(this.dateFrom),this.publicService.dateConverter(this.dateTo));
      if (res) {
        this.summaryList = res.summary;
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  printSummary(action) {
    let nepaliDate = new NepaliDate();
    let summaryMiti = nepaliDate.format('YYYY/MM/DD');
    let docDefinition = {
      content: [
        {
          layout: 'lightHorizontalLines',
          text: 'TOTAL SALES SUMMARY',
          fontSize: 16,
          alignment: 'center',
          bold: true,
          margin: [0, 20, 0, 30],
          // color: '#047886',
        },
        {
          columns: [
            [
              {
                text: 'DIWASH RETAILING',
                bold: true,
              },
            ],
            [
              {
                text: `MITI: ${summaryMiti}`,
                alignment: 'right',
              },
            ],
            //   {
            //     text: `Bill No : `,
            //     alignment: 'right',
            //   },
            // ],
          ],
        },
        {
          text: 'Order Details',
          style: 'sectionHeader',
        },
        {
          table: {
            headerRows: 1,
            // heights: '500',
            // minHeight: 500,
            widths: ['auto', '*', 'auto', 'auto'],
            body: [
              [
                { text: 'Date', bold: true },
                {
                  text: 'Description',
                  bold: true,
                },
                {
                  text: 'Due Amount',
                  bold: true,
                },
                {
                  text: 'Paid Amount',
                  bold: true,
                },
              ],
              ...this.summaryData.map((p) => [
                p.date,
                p.bill_id,
                // p.pricePer,
                p.due,
                p.pay,
              ]),
              // (p.pricePer * p.quantity).toFixed(2),
              // [
              //   { text: 'Total Amount', colSpan: 2 },
              //   {},
              //   this.summaryData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
              //   this.summaryData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
              // ],
            ],
          },
        },
      ],
      styles: {
        sectionHeader: {
          bold: true,
          decoration: 'underline',
          fontSize: 14,
          margin: [0, 15, 0, 15],
        },
      },
      // footer: {
      //   // columns: [
      //   //   { text: 'Total Amount', colSpan: 2 },
      //   //   {},
      //   //   this.summaryData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
      //   //   this.summaryData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
      //   // ]
      //   columns: [
      //     [
      //       { text: 'Received by', alignment: 'left', margin: [20, 0, 0, 0] },
      //       { text: 'Checked by', alignment: 'right', margin: [0, 0, 20, 0] },
      //     ],
      //   ],
      // },
      footer: {
        // columns: [
        //   { text: 'Total Amount', colSpan: 2 },
        //   {},
        //   this.summaryData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
        //   this.summaryData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
        // ],
        // columns: {
        //   text: 'Received by',
        //   alignment: 'left',
        //   margin: [20, 0, 0, 0],
        // },
        // columns: [
        //   [
        //     { text: 'Received by', alignment: 'left', margin: [20, 0, 0, 0] },
        //     { text: 'Checked by', alignment: 'right', margin: [0, 0, 20, 0] },
        //   ],
        // ],
      },
    };
    // if (action === 'download') {
    //   pdfMake.createPdf(docDefinition).download();
    // } else if (action === 'print') {
    //   pdfMake.createPdf(docDefinition).print();
    // } else {
    //   pdfMake.createPdf(docDefinition).open();
    // }
  }

  onCustomerSelect(event) {
    this.selectedBillId = null;
    this.getBillByCustomer(event.id);
    this.customerSelected = true;
  }

  async onBillSelect(event) {
    await this.getSummaryByCustomerAndBill();
    this.customerSelected = true;
  }

  async getSummaryByCustomerAndBill() {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getSummaryByBillAndDate(
        this.selectedBillId,
        this.dateFrom
      );
      if (res) {
        this.summaryData = JSON.parse(JSON.stringify(res));
        // this.dueAmount = this.summaryData[this.summaryData.length - 1].due;
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  async getBillByCustomer(id) {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getBillByCustomer(id);
      if (res) {
        this.billList = JSON.parse(JSON.stringify(res));
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }
}
