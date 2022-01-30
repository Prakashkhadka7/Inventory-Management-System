import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MainService } from 'src/app/services/main.service';
import { PublicService } from 'src/app/services/public.service';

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
      date: ['', { validators: Validators.required, updateOn: 'blur' }],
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
        console.log(res);
        this.codeList = JSON.parse(JSON.stringify(res));
        this.codeList = res;
      }
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  async getCustomerList() {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getCustomersList();

      if (res) {
        console.log(res);
        this.customerList = JSON.parse(JSON.stringify(res));
      }
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  delete() {
    this.publicService
      .alertBeforeConfirmation()
      .then(async (res) => {
        try {
          await this.mainService.deleteItem(this.itemId);
          this.publicService.dismiss();
          this.returnBack();
        } catch (error) {
          this.publicService.dismiss();
        }
      })
      .catch((err) => {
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
        console.log(index);
        this.addItemsForm.get('data')['controls'][index].patchValue({
          customer_id: this.selectedCustomerId,
        });
      });
    }
    if (
      this.addItemsForm.invalid ||
      this.selectedCustomerId === '' ||
      this.selectedCustomerId === null ||
      this.selectedCustomerId === undefined
    ) {
      this.publicService.scrollintoToError();
      return;
    }
    let total: number = 0;
    this.addItemsForm.value.data.forEach((element) => {
      total += element.amount;
      // element.customer_id = this.selectedCustomerId
    });
    // if (counterTotal != 0) {
    //   this.publicService.presentAlert('Error in total calculation.');
    //   return;
    // }
    // this.addItemsForm.value.data.total = 'j';
    this.tempData = this.addItemsForm.value;
    this.tempData.total = total;
    try {
      await this.mainService.addSoldItem(JSON.stringify(this.tempData));
      this.publicService.presentToast('Items added successfully.');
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
}
