import { Component, OnInit } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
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
  summaryData = [
    {
      id: 1,
      customer_id: 1,
      bill_id: 2,
      due: 5850,
      pay: 100,
      date: '2078/11/29',
      // "created_at": "2022-03-13T05:02:24.000000Z",
      // "updated_at": "2022-03-13T05:02:24.000000Z"
    },
    {
      id: 2,
      customer_id: 1,
      bill_id: 2,
      due: 0,
      pay: 5850,
      date: '2078/11/29',
      // "created_at": "2022-03-13T05:08:51.000000Z",
      // "updated_at": "2022-03-13T05:08:51.000000Z"
    },
  ];
  customerList: any = [];
  billList: any = [];
  customerSelected: boolean = false;
  selectedCustomerId: any;
  selectedBillId: any;
  showPage: boolean;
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

  printSummary(action) {
    let printData: Array<any> = [
      {
        id: 1,
        customer_id: 1,
        bill_id: 4,
        due: 200,
        pay: 0,
        date: '2078/09/20',
        // created_at: '2022-02-28 06:51:42',
        // updated_at: '2022-02-28 06:51:42',
      },
      {
        id: 2,
        customer_id: 1,
        bill_id: 4,
        due: 100,
        pay: 100,
        date: '2078/09/20',
        // created_at: '2022-02-28 07:00:03',
        // updated_at: '2022-02-28 07:00:03',
      },
    ];
    let docDefinition = {
      content: [
        {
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
            // [
            //   {
            //     text: `MITI: ${new Date(
            //       new Date().getFullYear(),
            //       new Date().getMonth(),
            //       new Date().getDate()
            //     ).toLocaleDateString()}`,
            //     alignment: 'right',
            //   },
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
              ...printData.map((p) => [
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
              //   printData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
              //   printData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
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
      //   //   printData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
      //   //   printData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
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
        //   printData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
        //   printData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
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
    if (action === 'download') {
      pdfMake.createPdf(docDefinition).download();
    } else if (action === 'print') {
      pdfMake.createPdf(docDefinition).print();
    } else {
      pdfMake.createPdf(docDefinition).open();
    }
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
        this.date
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
