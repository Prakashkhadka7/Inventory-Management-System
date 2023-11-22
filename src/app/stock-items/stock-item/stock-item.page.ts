import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MainService } from '../../services/main.service';
import { PublicService } from '../../services/public.service';

@Component({
  selector: 'app-stock-item',
  templateUrl: './stock-item.page.html',
  styleUrls: ['./stock-item.page.scss'],
})
export class StockItemPage implements OnInit {
  selectedCode: any;
  codeList: any;
  itemId: any;
  isAddButtonDisable: boolean = false;
  nameDisable: boolean = false;
  stockDetails: any;
  test: any;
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
  //  spaceCheck:boolean = false;
  addItemsForm: FormGroup;
  itemsArray: FormArray;
  language: any = 'ne';
  dateOfEntry: any;

  async ngOnInit(): Promise<void> {
    this.itemId = this.actRoute.snapshot.params['id'];
    this.addItemsForm = this.formBuilder.group({
      itemsArray: this.formBuilder.array(
        [this.createItem()],
        [Validators.required]
      ),
    });
    if (this.itemId !== '0') {
      this.isAddButtonDisable = true;
      await this.getStockitemsById(this.itemId);
    }
    this.showPage = true;
  }

  createItem() {
    return this.formBuilder.group({
      code: ['', { validators: Validators.required, updateOn: 'blur' }],
      name: ['', { validators: Validators.required, updateOn: 'blur' }],
      quantity: ['', { validators: Validators.required, updateOn: 'blur' }],
      pricePer: ['', { validators: Validators.required, updateOn: 'blur' }],
      totalAmount: ['', { validators: Validators.required, updateOn: 'blur' }],
      remarks: ['', { validators: Validators.required, updateOn: 'blur' }],
      // dateOfEntry: ['', { validators: Validators.required, updateOn: 'blur' }],
    });
  }

  returnBack() {
    this.router.navigate(['/stockitems'], { replaceUrl: true });
  }

  onCodeSelect(event, i) {
    // this.actRoute
    this.addItemsForm.get('itemsArray')['controls'][i].patchValue({
      name: event.name,
    });
    if (event.name !== '' || event.name !== null || event.name !== undefined) {
      this.nameDisable = true;
    } else {
      this.nameDisable = false;
    }
  }

  // formatter: DateFormatter = (date) => {
  //   return `${date.year} साल, ${date.month} महिना, ${date.day} गते`;
  // };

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
        // this.publicService.log(err, this.publicService.LOG);
      });
  }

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

  addTagFn(name) {
    let tempName = name;
    tempName.replace(/ /g, '');
    return { code: tempName };
  }

  updateTotal(i) {
    // setTimeout(() => {
    //   this.addItemsForm.get('itemsArray')['controls'][i].patchValue({
    //     totalAmount : this.addItemsForm.value.itemsArray[i].quantity * this.addItemsForm.value.itemsArray[i].pricePer
    //   });
    // }, 50);

    if (
      this.addItemsForm.value.itemsArray[i].quantity != null &&
      this.addItemsForm.value.itemsArray[i].quantity != '' &&
      this.addItemsForm.value.itemsArray[i].pricePer != null &&
      this.addItemsForm.value.itemsArray[i].pricePer != ''
    ) {
      this.addItemsForm.get('itemsArray')['controls'][i].patchValue({
        totalAmount:
          this.addItemsForm.value.itemsArray[i].quantity *
          this.addItemsForm.value.itemsArray[i].pricePer,
      });
    }
  }

  onSubmit() {
    this.submitted = true;
    if (
      this.addItemsForm.invalid ||
      this.dateOfEntry == '' ||
      this.dateOfEntry == null ||
      this.dateOfEntry == undefined
    ) {
      this.publicService.scrollintoToError();
      return;
    }
    let counterTotal = 0;
    this.addItemsForm.value.itemsArray.forEach((element) => {
      element.dateOfEntry = this.publicService.dateConverter(this.dateOfEntry);
      if (element.totalAmount == 0 || element.totalAmount == null) {
        counterTotal++;
      }
      if (element.totalAmount != element.quantity * element.pricePer) {
        counterTotal++;
      }
    });
    if (counterTotal != 0) {
      this.publicService.presentAlert('Error in total calculation.');
      return;
    }
    try {
      this.publicService.loadingPresent();
      if(this.itemId=="0"){
      this.mainService.addNewItem(this.addItemsForm.value.itemsArray);
      }
      else{
        this.mainService.editItem(this.itemId, this.addItemsForm.value.itemsArray[0]);

      }
      this.publicService.presentToast('Items added successfully.');
      this.publicService.dismiss();
      this.returnBack();
    } catch (err) {
      this.publicService.dismiss();
      // this.publicService.presentAlert(err);
      //  this.publicService.log(err, this.publicService.LOG);
    }
  }

  addItem() {
    this.itemsArray = this.addItemsForm.get('itemsArray') as FormArray;
    this.itemsArray.push(this.createItem());
  }

  deleteItemRow(index: number) {
    const add = this.addItemsForm.get('itemsArray') as FormArray;
    add.removeAt(index);
  }

  show(event) {
    // console.log(event);
  }

  async getStockitemsById(id) {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getStockitemDetails(id);
      if (res && res.status && res.product) {
        const productDetails = res.product;
  
        // Assuming there is only one item in the itemsArray
        const itemFormGroup = this.createItem(); // Create a new form group
        itemFormGroup.patchValue({
          code: productDetails.code,
          name: productDetails.name,
          quantity: productDetails.quantity,
          pricePer: productDetails.rate,
          totalAmount: productDetails.total_amount,
          remarks: productDetails.remarks,
          // dateOfEntry: this.publicService.reversedDateConverter(productDetails.date),
        });
  
        // Replace the existing item in the itemsArray with the patched item
        const itemsArray = this.addItemsForm.get('itemsArray') as FormArray;
        itemsArray.setControl(0, itemFormGroup); // Use setControl to replace the item
  
        this.publicService.dismiss();
      } else {
        // Handle error or show a message that the product details couldn't be fetched
        this.publicService.presentToast('Error fetching product details');
        this.publicService.dismiss();
      }
    } catch (error) {
      // Handle error
      this.publicService.presentToast('Error fetching product details');
      this.publicService.dismiss();
    }
  }
  
  
  
  
}
