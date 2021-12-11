import { PopoverController } from '@ionic/angular';
import { AccountService } from 'src/app/services/account.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profilepopover',
  templateUrl: './profilepopover.component.html',
  styleUrls: ['./profilepopover.component.css'],
})
export class ProfilepopoverComponent implements OnInit {
  constructor(
    public accountService: AccountService,
    public popController: PopoverController
  ) {}

  // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
  ngOnInit(): void {}
  dismissPopover() {
    this.popController.dismiss();
  }
}
