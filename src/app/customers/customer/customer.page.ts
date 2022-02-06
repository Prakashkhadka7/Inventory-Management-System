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
  constructor(
    private router: Router,
    private actRoute: ActivatedRoute,
    private formBuilder: FormBuilder,
    private mainService: MainService,
    public publicService: PublicService
  ) {}

  ngOnInit() {
    this.itemId = this.actRoute.snapshot.params['id'];
    this.customerForm = this.formBuilder.group({
      firstname: ['', Validators.required],
      middlename: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required],
    });
    this.showPage = true;
  }

  onSubmit() {
    if (this.customerForm.invalid) {
      this.publicService.scrollintoToError();
      return;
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
}
