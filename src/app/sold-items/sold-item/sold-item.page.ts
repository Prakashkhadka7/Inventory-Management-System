import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { MainService } from 'src/app/services/main.service';
import { PublicService } from 'src/app/services/public.service';

pdfMake.vfs = pdfFonts.pdfMake.vfs;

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
      // date: [''],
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
        this.codeList = res.body;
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
      element.date = this.date;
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
    this.tempData = this.addItemsForm.value;
    this.tempData['total'] = total;
    try {
      await this.mainService.addSoldItem(JSON.stringify(this.tempData));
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

  printBill(action = 'open') {
    let i = 0;
    let printData: Array<any> = [
      {
        amount: 7000,
        code: 'chewgum',
        customer_id: 8,
        date: '2078/10/28',
        name: 'chewing gums',
        quantity: 50,
      },
      {
        amount: 7000,
        code: 'chewgum',
        customer_id: 8,
        date: '2078/10/28',
        name: 'chewing gums',
        quantity: 50,
      },
      {
        amount: 7000,
        code: 'chewgum',
        customer_id: 8,
        date: '2078/10/28',
        name: 'chewing gums',
        quantity: 50,
      },
      {
        amount: 7000,
        code: 'chewgum',
        customer_id: 8,
        date: '2078/10/28',
        name: 'chewing gums',
        quantity: 50,
      },
      {
        amount: 7000,
        code: 'chewgum',
        customer_id: 8,
        date: '2078/10/28',
        name: 'chewing gums',
        quantity: 50,
      },
      {
        amount: 7000,
        code: 'chewgum',
        customer_id: 8,
        date: '2078/10/28',
        name: 'chewing gums',
        quantity: 50,
      },
    ];
    let docDefinition = {
      content: [
        {
          text: 'C H H A L A N',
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
                text: `MITI: ${new Date(
                  new Date().getFullYear(),
                  new Date().getMonth(),
                  new Date().getDate()
                ).toLocaleDateString()}`,
                alignment: 'right',
              },
              {
                text: `Bill No : `,
                alignment: 'right',
              },
            ],
          ],
        },
        // {
        //   text: 'CASH DIWASH RETAILING',
        //   fontSize: 20,
        //   bold: true,
        //   alignment: 'left',
        //   // decoration: 'underline',
        //   color: 'skyblue',
        //
        // {
        //   columns: [
        //     [
        //       {
        //         text: this.tempData.name,
        //         bold: true,
        //       },
        //       { text: this.tempData.address },
        //       { text: this.tempData.email },
        //       { text: this.tempData.contactNo },
        //     ],
        //     [
        //       {
        //         text: `Date: ${new Date().toLocaleString()}`,
        //         alignment: 'right',
        //       },
        //       {
        //         text: `Bill No : ${(Math.random() * 1000).toFixed(0)}`,
        //         alignment: 'right',
        //       },
        //     ],
        //   ],
        // },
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
                { text: 'S.N', bold: true },
                {
                  text: 'Product',
                  bold: true,
                },
                {
                  text: 'Quantity',
                  bold: true,
                },
                {
                  text: 'Amount',
                  bold: true,
                },
              ],
              ...printData.map(
                (p) => (
                  (i = i + 1),
                  [
                    `${i}`,
                    p.name,
                    // p.pricePer,
                    p.quantity,
                    p.amount,
                  ]
                  // (p.pricePer * p.quantity).toFixed(2),
                )
              ),
              [
                { text: 'Total Amount', colSpan: 2 },
                {},
                printData.reduce((sum, p) => sum + p.quantity, 0).toFixed(2),
                printData.reduce((sum, p) => sum + p.amount, 0).toFixed(2),
              ],
            ],
          },
        },
        // {
        //   text: 'Additional Details',
        //   style: 'sectionHeader',
        // },
        // {
        //   columns: [
        //     // [{ qr: `${printData.name}`, fit: '50' }],
        //     [{ text: 'Signature', alignment: 'right', italics: true }],
        //   ],
        // },
        // {
        //   columns: [
        //     [
        //       {
        //         text: 'Received by',
        //         bold: true,
        //         margin: [0, 0, 20, 0],
        //       },
        //     ],
        //     [
        //       {
        //         text: 'Checked by',
        //         alignment: 'right',
        //         bold: true,
        //         margin: [20, 0, 0, 0],
        //       },
        //     ],
        //   ],
        // },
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
        columns: [
          [
            { text: 'Received by', alignment: 'left', margin: [20, 0, 0, 0] },
            { text: 'Checked by', alignment: 'right', margin: [0, 0, 20, 0] },
          ],
        ],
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

  onCodeSelect(event, i) {
    console.log(event.name, event);
    this.addItemsForm.get('data')['controls'][i].patchValue({
      name: event.name,
    });
  }
}
