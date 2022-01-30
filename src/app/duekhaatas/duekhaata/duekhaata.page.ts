import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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
  submitted: boolean = false;
  selectedCustomerId: any;
  showPage: boolean = false;
  customerSelected: boolean = false;
  billList: any;
  selectedBillById: any;
  dueAmount: any;
  selectedBillId: any;
  dueDetails: any;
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
      let res = await this.mainService.getCustomersList();

      if (res) {
        console.log(res);
        this.customerList = JSON.parse(JSON.stringify(res));
      }
    } catch (error) {
      this.publicService.dismiss();
    }
  }

  onSubmit() {}

  returnBack() {
    this.router.navigate(['/duekhaatas'], { replaceUrl: true });
  }
}
