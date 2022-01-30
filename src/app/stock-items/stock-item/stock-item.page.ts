import { Router, ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { MainService } from '../../services/main.service';
import { PublicService } from '../../services/public.service';
import NepaliDatepicker from 'nepali-datepicker-and-dateinput';

@Component({
  selector: 'app-stock-item',
  templateUrl: './stock-item.page.html',
  styleUrls: ['./stock-item.page.scss'],
})
export class StockItemPage implements OnInit {
  itemId: any;
  isAddButtonDisable: boolean = false;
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

  ngOnInit(): void {
    this.itemId = this.actRoute.snapshot.params['id'];
    this.addItemsForm = this.formBuilder.group({
      itemsArray: this.formBuilder.array(
        [this.createItem()],
        [Validators.required]
      ),
    });
    if(this.itemId !== '0'){
      this.isAddButtonDisable = true;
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
      remarks: [''],
      dateOfEntry: ['', { validators: Validators.required, updateOn: 'blur' }],
    });
  }

  returnBack() {
    this.router.navigate(['/stockitems'], { replaceUrl: true });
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

  ionViewDidEnter(){

  }

updateTotal(i){
// setTimeout(() => {
//   this.addItemsForm.get('itemsArray')['controls'][i].patchValue({
//     totalAmount : this.addItemsForm.value.itemsArray[i].quantity * this.addItemsForm.value.itemsArray[i].pricePer
//   });
// }, 50);

  if(this.addItemsForm.value.itemsArray[i].quantity != null && this.addItemsForm.value.itemsArray[i].quantity != '' && this.addItemsForm.value.itemsArray[i].pricePer != null && this.addItemsForm.value.itemsArray[i].pricePer != ''){
    this.addItemsForm.get('itemsArray')['controls'][i].patchValue({
      totalAmount : this.addItemsForm.value.itemsArray[i].quantity * this.addItemsForm.value.itemsArray[i].pricePer
    })
  }
}

  onSubmit() {
    this.submitted = true;
    if (this.addItemsForm.invalid) {
      this.publicService.scrollintoToError();
      return;
    }
    let counterTotal = 0;
    this.addItemsForm.value.itemsArray.forEach(element => {
      if(element.totalAmount == 0 || element.totalAmount == null){
        counterTotal++;
      }
      if(element.totalAmount != element.quantity * element.pricePer ){
        counterTotal++
      }
    });
    if(counterTotal !=0){
      this.publicService.presentAlert('Error in total calculation.')
      return
    }
    try {
      this.mainService.addNewItem(this.addItemsForm.value.itemsArray);
      this.publicService.presentToast('Items added successfully.')
    } catch (err) {
      this.publicService.presentAlert(err)
      //  this.publicService.log(err, this.publicService.LOG);
    }
    console.log(this.addItemsForm.value);
  }

  addItem() {
    this.itemsArray = this.addItemsForm.get('itemsArray') as FormArray;
    this.itemsArray.push(this.createItem());
  }

  deleteItemRow(index: number) {
    const add = this.addItemsForm.get('itemsArray') as FormArray;
    add.removeAt(index);
  }
}
