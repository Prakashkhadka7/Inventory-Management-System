import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MainService } from 'src/app/services/main.service';
import { PublicService } from 'src/app/services/public.service';

@Component({
  selector: 'app-billprinting',
  templateUrl: './billprinting.page.html',
  styleUrls: ['./billprinting.page.scss'],
})
export class BillprintingPage implements OnInit {
  customerList: any;
  submitted: boolean = false;
  selectedCustomerId: any;
  showPage: boolean = false;
  customerSelected: boolean = false;
  billList: any;
  paidAmount: any;
  selectedBillById: any;
  dueAmount: any;
  selectedBillId: any;
  dueDetails: any[] = [];
  constructor(
    private router: Router,
    private actRoute: ActivatedRoute,
    private formBuilder: FormBuilder,
    private mainService: MainService,
    public publicService: PublicService
  ) {}

  ngOnInit() {}

  returnBack() {
    this.router.navigate(['/solditems'], { replaceUrl: true });
  }

  onSubmit() {}

  onCustomerSelect(event) {
    this.getBillByCustomer(event.id);
    this.customerSelected = true;
  }

  async onBillSelect(event) {
    let res = await this.getBillByCustomerAndBill();
    this.customerSelected = true;
  }

  async getBillByCustomerAndBill() {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getDueListByBillAndCustomer(
        this.selectedCustomerId,
        this.selectedBillId
      );
      if (res) {
        console.log(res);
        this.dueDetails = JSON.parse(JSON.stringify(res));
        this.dueAmount = this.dueDetails[this.dueDetails.length - 1].due;
      }
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  async getBillByCustomer(id) {
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.getBillByCustomer(id);
      if (res) {
        console.log(res);
        this.billList = JSON.parse(JSON.stringify(res));
      }
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  async ionViewDidEnter() {
    await this.getCustomerList();
    this.showPage = true;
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
        console.log(res);
        this.customerList = JSON.parse(JSON.stringify(res.body));
      }
    } catch (error) {
      this.publicService.dismiss();
    }
  }
}
