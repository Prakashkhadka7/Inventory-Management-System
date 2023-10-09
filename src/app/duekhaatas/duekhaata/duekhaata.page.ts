import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import NepaliDate from 'nepali-date-converter';
import { MainService } from '../../services/main.service';
import { PublicService } from '../../services/public.service';

@Component({
  selector: 'app-duekhaata',
  templateUrl: './duekhaata.page.html',
  styleUrls: ['./duekhaata.page.scss'],
})
export class DuekhaataPage implements OnInit {
  itemsSelected: any;
  customerList: any;
  enable:boolean=false;
  submitted: boolean = false;
  selectedCustomerId: any;
  showPage: boolean = false;
  customerSelected: boolean = false;
  billList: any;
  paidAmount: any;
  amount:any;
  selectedBillById: any;
  dueAmount: any;
  selectedBillId: any;
  dueDetails: any[] = [];
  constructor(
    public publicService: PublicService,
    private mainService: MainService,
    private router: Router
  ) {}

  ngOnInit() {}

  search() {}

  delete() {}

  addCustomer() {}

  onCustomerSelect(event) {
    this.getDuelistByCustomer(event.id);
    this.customerSelected = true;
  }

  async onBillSelect(event) {
    // await this.getBillByCustomerAndBill();
    this.customerSelected = true;
  }

  checkPreviousDue() {
    if (this.selectedBillId && this.selectedCustomerId) {
    }
  }

  async checkIfPrevDueExists() {
    this.publicService.loadingPresent();
    try {
      let obj = {
        customer_id: this.selectedCustomerId,
        bill_id: this.selectedBillId,
      };
      let res = await this.mainService.checkPreviousDue(obj);
      if (res) {
        this.dueDetails = JSON.parse(JSON.stringify(res));
        this.dueAmount = this.dueDetails[this.dueDetails.length - 1].due;
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  async getDuelistByCustomer(id) {
    this.publicService.loadingPresent();
    try {
     
        let customer_id=this.selectedCustomerId;
    
      let res = await this.mainService.getDuelistByCustomer(customer_id);
      if (res) {
        // this.billList = JSON.parse(JSON.stringify(res));
        this.dueDetails = res;
        console.log(res.data.due);
        // this.dueAmount = this.dueDetails[this.dueDetails.length - 1].due;
      }
      this.publicService.dismiss();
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
        'id',
        0,
        1,
        ''
      );
      if (res) {
        this.customerList =  res.body.customers.data;
      }
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  onSubmit() {}

  async payDue() {
    let date1 = new NepaliDate();
    let testDate = date1.format('YYYY/MM/DD'); // 'Monday, 24 Aswin 2051'
    let data = {
      customer_id: this.selectedCustomerId,
      amount: this.paidAmount,
      date: testDate,
    };
    this.publicService.loadingPresent();
    try {
      let res = await this.mainService.payDue(data, this.selectedBillId);
      this.publicService.presentToast(res['Message']);
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  async addDue() {
    // let date1 = new NepaliDate();
    // let testDate = date1.format('YYYY/MM/DD'); // 'Monday, 24 Aswin 2051'
    let data = {
      customer_id: this.selectedCustomerId,
      amount: this.amount,
    };
    this.publicService.loadingPresent();
    
    try {
      let res = await this.mainService.addDue(data, this.selectedCustomerId);
      this.publicService.presentToast(res['Message']);
      this.publicService.dismiss();
    } catch (error) {
      this.publicService.dismiss();
    }
  }
  

  returnBack() {
    this.router.navigate(['/duekhaatas'], { replaceUrl: true });
  }
}
