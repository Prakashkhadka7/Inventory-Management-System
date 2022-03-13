import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MainService } from 'src/app/services/main.service';
import { PublicService } from 'src/app/services/public.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.page.html',
  styleUrls: ['./customer.page.scss'],
})
export class CustomerPage implements OnInit {
  showPage: boolean = false;
  customerForm: FormGroup;
  submitted: boolean = false;
  itemId: any;
  customerDetails: any;
  constructor(
    private router: Router,
    private actRoute: ActivatedRoute,
    private formBuilder: FormBuilder,
    private mainService: MainService,
    public publicService: PublicService
  ) {}

  async ngOnInit() {
    this.itemId = this.actRoute.snapshot.params['id'];
    this.customerForm = this.formBuilder.group({
      firstname: ['', { validators: Validators.required, updateOn: 'blur' }],
      middlename: [''],
      lastname: ['', { validators: Validators.required, updateOn: 'blur' }],
      email: ['', { validators: Validators.required, updateOn: 'blur' }],
      address: ['', { validators: Validators.required, updateOn: 'blur' }],
      phone: ['', { validators: Validators.required, updateOn: 'blur' }],
    });
    if (this.itemId !== '0') {
      await this.getCustomerDetailsById(this.itemId);
    }
    this.showPage = true;
  }

  async onSubmit() {
    this.submitted = true;
    if (this.customerForm.invalid) {
      this.publicService.scrollintoToError();
      return;
    }
    try {
      this.publicService.loadingPresent();
      await this.mainService.addCustomer(this.customerForm.value);
      this.publicService.dismiss();
      this.publicService.presentToast('Customer added successfully');
      this.returnBack();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  returnBack() {
    this.router.navigate(['/customers'], { replaceUrl: true });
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
        // this.publicService.log(err, this.publicService.LOG);
      });
  }

  async getCustomerDetailsById(id) {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getCustomerDetails(id);
      if (res) {
        this.customerDetails = res;
      }
      this.customerForm.patchValue({
        firstname: this.customerDetails.firstname,
        middlename: this.customerDetails.middlename,
        lastname: this.customerDetails.lastname,
        email: this.customerDetails.email,
        address: this.customerDetails.address,
        phone: this.customerDetails.phone,
      });
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }
}
