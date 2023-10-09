import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MainService } from 'src/app/services/main.service';
import { PublicService } from 'src/app/services/public.service';

// pdfMake.vfs = pdfFonts.pdfMake.vfs;
// pdfMake.fonts = {
//   Roboto: {
//     normal:
//       'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Regular.ttf',
//     bold: 'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Medium.ttf',
//     italics:
//       'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Italic.ttf',
//     bolditalics:
//       'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-MediumItalic.ttf',
//   },
//   Nepali: {
//     normal: 'https://cdn.jsdelivr.net/gh/Prakashkhadka7/fonts@main/AGRA.TTF',
//     bold: 'https://cdn.jsdelivr.net/gh/Prakashkhadka7/fonts@main/AGRA.TTF',
//     italics: 'https://cdn.jsdelivr.net/gh/Prakashkhadka7/fonts@main/AGRA.TTF',
//   },
// };

@Component({
  selector: 'app-sold-item',
  templateUrl: './sold-item.page.html',
  styleUrls: ['./sold-item.page.scss'],
})
export class SoldItemPage implements OnInit {
  itemId: any;
  tempData: any;
  customerList: any;
  selectedCustomerId: any;
  isAddButtonDisable: boolean = false;
  codeList: any;
  constructor(
    private router: Router,
    private actRoute: ActivatedRoute,
    private formBuilder: FormBuilder,
    private mainService: MainService,
    public publicService: PublicService
  ) {}
  submitted: boolean = false;
  showPage: boolean = false;
  spaceCheck: boolean = false;
  subjectCheck: boolean = false;
  addItemsForm: FormGroup;
  data: FormArray;
  date: any;

  ngOnInit(): void {
    this.itemId = this.actRoute.snapshot.params['id'];
    this.addItemsForm = this.formBuilder.group({
      total: Number,
      data: this.formBuilder.array([this.createItem()], [Validators.required]),
    });
    if (this.itemId !== '0') {
      this.isAddButtonDisable = true;
    }
    this.showPage = true;
  }

  createItem() {
    return this.formBuilder.group({
      code: ['', { validators: Validators.required, updateOn: 'blur' }],
      name: ['', { validators: Validators.required, updateOn: 'blur' }],
      quantity: ['', { validators: Validators.required, updateOn: 'blur' }],
      amount: ['', { validators: Validators.required, updateOn: 'blur' }],
      pricePer: ['', { validators: Validators.required, updateOn: 'blur' }],
      customer_id: ['', { validators: Validators.required, updateOn: 'blur' }],
    });
  }

  returnBack() {
    this.router.navigate(['/solditems'], { replaceUrl: true });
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
        // this.codeList = JSON.parse(JSON.stringify(res.body));
        this.codeList = res.body.products.data;
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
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

  delete() {
    this.publicService
      .alertBeforeConfirmation()
      .then(async (res) => {
        try {
          this.publicService.loadingPresent();
          await this.mainService.deleteItem(this.itemId);
          this.publicService.dismiss();
          this.returnBack();
        } catch (error) {
          this.publicService.dismiss();
        }
      })
      .catch((err) => {
        this.publicService.dismiss();
        // this.publicService.log(err, this.publicService.LOG);
      });
  }

  async ionViewDidEnter() {
    await this.getCustomerList();
    await this.getCodeList();
  }

  async ionViewDidLeave() {
    this.addItemsForm.reset();
  }

  updateTotal(i) {
    // if (
    //   this.addItemsForm.value.data[i].quantity != null &&
    //   this.addItemsForm.value.data[i].quantity != '' &&
    //   this.addItemsForm.value.data[i].pricePer != null &&
    //   this.addItemsForm.value.data[i].pricePer != ''
    // ) {
    //   this.addItemsForm.get('data')['controls'][i].patchValue({
    //     totalAmount:
    //       this.addItemsForm.value.data[i].quantity *
    //       this.addItemsForm.value.data[i].pricePer,
    //   });
    // }
    if (
      this.addItemsForm.value.data[i].quantity != null &&
      this.addItemsForm.value.data[i].quantity != '' &&
      this.addItemsForm.value.data[i].pricePer != null &&
      this.addItemsForm.value.data[i].pricePer != ''
    ) {
      this.addItemsForm.get('data')['controls'][i].patchValue({
        amount:
          this.addItemsForm.value.data[i].quantity *
          this.addItemsForm.value.data[i].pricePer,
      });
    }
  }

  async onSubmit() {
    this.submitted = true;
    if (
      this.selectedCustomerId != '' ||
      this.selectedCustomerId != null ||
      this.selectedCustomerId != undefined
    ) {
      this.addItemsForm.value.data.forEach((element, index) => {
        this.addItemsForm.get('data')['controls'][index].patchValue({
          customer_id: this.selectedCustomerId,
        });
      });
    }
    if (
      this.addItemsForm.invalid ||
      this.selectedCustomerId === '' ||
      this.selectedCustomerId === null ||
      this.selectedCustomerId === undefined ||
      this.date == '' ||
      this.date == null ||
      this.date == undefined
    ) {
      this.publicService.scrollintoToError();
      return;
    }
    let total: number = 0;
    let counterFlag: number = 0;
    this.addItemsForm.value.data.forEach((element) => {
      element.date = this.publicService.dateConverter(this.date);
      delete element.pricePer;
      total += element.amount;
      if (element.date == '' || element.date == null) {
        counterFlag++;
      }
      // element.customer_id = this.selectedCustomerId
    });
    if (counterFlag != 0) {
      return;
    }
    // if (counterTotal != 0) {
    //   this.publicService.presentAlert('Error in total calculation.');
    //   return;
    // }
    // this.addItemsForm.value.data.total = 'j';
    this.tempData = this.addItemsForm.value.data;
    this.tempData['total'] = total;
    try {
      await this.mainService.addSoldItem(JSON.stringify(this.tempData));
      // this.printBill();
      this.publicService.presentToast('Items added successfully.');
      this.returnBack();
    } catch (err) {
      this.publicService.presentAlert(err);
      //  this.publicService.log(err, this.publicService.LOG);
    }
  }

  addItem() {
    this.data = this.addItemsForm.get('data') as FormArray;
    this.data.push(this.createItem());
  }

  deleteItemRow(index: number) {
    const add = this.addItemsForm.get('data') as FormArray;
    add.removeAt(index);
  }

  // printBill() {

  // }
  convertTowords(numberValue) {
    // System for American Numbering
    var th_val = ['', 'thousand', 'million', 'billion', 'trillion'];
    // System for uncomment this line for Number of English
    // var th_val = ['','thousand','million', 'milliard','billion'];
    var dg_val = [
      'zero',
      'one',
      'two',
      'three',
      'four',
      'five',
      'six',
      'seven',
      'eight',
      'nine',
    ];
    var tn_val = [
      'ten',
      'eleven',
      'twelve',
      'thirteen',
      'fourteen',
      'fifteen',
      'sixteen',
      'seventeen',
      'eighteen',
      'nineteen',
    ];
    var tw_val = [
      'twenty',
      'thirty',
      'forty',
      'fifty',
      'sixty',
      'seventy',
      'eighty',
      'ninety',
    ];

    function toWordsconver(s) {
      s = s.toString();
      s = s.replace(/[\, ]/g, '');
      if (s != parseFloat(s)) return 'not a number ';
      var x_val = s.indexOf('.');
      if (x_val == -1) x_val = s.length;
      if (x_val > 15) return 'too big';
      var n_val = s.split('');
      var str_val = '';
      var sk_val = 0;
      for (var i = 0; i < x_val; i++) {
        if ((x_val - i) % 3 == 2) {
          if (n_val[i] == '1') {
            str_val += tn_val[Number(n_val[i + 1])] + ' ';
            i++;
            sk_val = 1;
          } else if (n_val[i] != 0) {
            str_val += tw_val[n_val[i] - 2] + ' ';
            sk_val = 1;
          }
        } else if (n_val[i] != 0) {
          str_val += dg_val[n_val[i]] + ' ';
          if ((x_val - i) % 3 == 0) str_val += 'hundred ';
          sk_val = 1;
        }
        if ((x_val - i) % 3 == 1) {
          if (sk_val) str_val += th_val[(x_val - i - 1) / 3] + ' ';
          sk_val = 0;
        }
      }
      if (x_val != s.length) {
        var y_val = s.length;
        str_val += 'point ';
        for (var i: number = x_val + 1; i < y_val; i++)
          str_val += dg_val[n_val[i]] + ' ';
      }
      return str_val.replace(/\s+/g, ' ');
    }
    return toWordsconver(numberValue);
  }

  // detectLang(text) {
  //   let lang = 'ENG';

  //   if (/[A-Z]|[a-z]/g.test(text)) {
  //     lang = 'ENG';
  //   }

  //   // if (/[क-ज्ञ ]/gi.test(text)) {
  //   //     lang='Nep';
  //   // }
  //   let pattern = /^[\u0900-\u097F\s]*$/;
  //   if (pattern.test(text)) {
  //     lang = 'Nep';
  //   }

  //   if (lang === 'Nep') {
  //     return true;
  //   } else return false;
  // }

  // printBill(action = 'download') {
  //   let nepaliDate = new NepaliDate();
  //   let summaryMiti = nepaliDate.format('YYYY/MM/DD');
  //   let i = 0;
  //   let printData: Array<any> = this.tempData.data;

  //   if (printData && printData.length > 0) {
  //     //   {
  //     //     amount: 7000,
  //     //     code: 'chewgum',
  //     //     customer_id: 8,
  //     //     date: '2078/10/28',
  //     //     name: 'chewing gums',
  //     //     quantity: 50,
  //     //   },
  //     //   {
  //     //     amount: 7000,
  //     //     code: 'chewgum',
  //     //     customer_id: 8,
  //     //     date: '2078/10/28',
  //     //     name: 'chewing gums',
  //     //     quantity: 50,
  //     //   },
  //     //   {
  //     //     amount: 7000,
  //     //     code: 'chewgum',
  //     //     customer_id: 8,
  //     //     date: '2078/10/28',
  //     //     name: 'chewing gums',
  //     //     quantity: 50,
  //     //   },
  //     //   {
  //     //     amount: 7000,
  //     //     code: 'chewgum',
  //     //     customer_id: 8,
  //     //     date: '2078/10/28',
  //     //     name: 'chewing gums',
  //     //     quantity: 50,
  //     //   },
  //     //   {
  //     //     amount: 7000,
  //     //     code: 'chewgum',
  //     //     customer_id: 8,
  //     //     date: '2078/10/28',
  //     //     name: 'chewing gums',
  //     //     quantity: 50,
  //     //   },
  //     //   {
  //     //     amount: 7000,
  //     //     code: 'chewgum',
  //     //     customer_id: 8,
  //     //     date: '2078/10/28',
  //     //     name: 'chewing gums',
  //     //     quantity: 50,
  //     //   },
  //     // ];
  //     let docDefinition = {
  //       defaultStyle: {
  //         font: 'Roboto',
  //       },
  //       content: [
  //         {
  //           text: 'C H H A L A N',
  //           fontSize: 16,
  //           alignment: 'center',
  //           bold: true,
  //           margin: [0, 20, 0, 30],
  //           // color: '#047886',
  //         },
  //         {
  //           columns: [
  //             [
  //               {
  //                 text: 'DIWASH RETAILING',
  //                 bold: true,
  //               },
  //             ],
  //             [
  //               {
  //                 text: `MITI: ${summaryMiti}`,
  //                 alignment: 'right',
  //               },
  //               {
  //                 text: `Bill No : `,
  //                 alignment: 'right',
  //               },
  //             ],
  //           ],
  //         },
  //         {
  //           text: 'Order Details',
  //           style: 'sectionHeader',
  //         },
  //         {
  //           table: {
  //             headerRows: 1,
  //             // heights: '500',
  //             // minHeight: 500,
  //             widths: ['auto', '*', 'auto', 'auto'],
  //             body: [
  //               [
  //                 { text: 'S.N', bold: true },
  //                 {
  //                   text: 'Product',
  //                 },
  //                 {
  //                   text: 'Quantity',
  //                   bold: true,
  //                 },
  //                 {
  //                   text: 'Amount',
  //                   bold: true,
  //                 },
  //               ],
  //               ...printData.map(
  //                 (p) => (
  //                   (i = i + 1),
  //                   [
  //                     `${i}`,
  //                     {
  //                       text: p.name,
  //                     },
  //                     // p.pricePer,
  //                     p.quantity,
  //                     p.amount,
  //                   ]
  //                   // (p.pricePer * p.quantity).toFixed(2),
  //                 )
  //               ),
  //               [
  //                 { text: 'Total Amount', colSpan: 2 },
  //                 {},
  //                 printData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
  //                 printData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
  //               ],
  //             ],
  //           },
  //         },
  //       ],
  //       styles: {
  //         sectionHeader: {
  //           bold: true,
  //           decoration: 'underline',
  //           fontSize: 14,
  //           margin: [0, 15, 0, 15],
  //         },
  //       },
  //       footer: {
  //         columns: [
  //           {
  //             stack: [
  //               // second column consists of paragraphs
  //               {
  //                 text: 'Total Amount in words',
  //                 alignment: 'left',
  //                 margin: [20, 0, 0, 0],
  //               },
  //               {
  //                 text: 'Received By..........',
  //                 alignment: 'left',
  //                 margin: [20, 0, 0, 0],
  //               },
  //             ],
  //           },
  //           {
  //             stack: [
  //               // second column consists of paragraphs
  //               {
  //                 text: `${this.convertTowords(
  //                   this.tempData.total
  //                 ).toUpperCase()}`,
  //                 alignment: 'right',
  //                 margin: [0, 0, 20, 0],
  //               },
  //               {
  //                 text: 'Checked by...........',
  //                 alignment: 'right',
  //                 margin: [0, 0, 20, 0],
  //               },
  //             ],
  //           },
  //         ],
  //       },
  //     };
  //     if (action === 'download') {
  //       pdfMake.createPdf(docDefinition).download();
  //     } else if (action === 'print') {
  //       pdfMake.createPdf(docDefinition).print();
  //     } else {
  //       pdfMake.createPdf(docDefinition).open();
  //     }
  //   }
  // }

  onCodeSelect(event, i) {
    this.addItemsForm.get('data')['controls'][i].patchValue({
      name: event.name,
    });
  }
}
