import { PublicService } from './services/public.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  isInventory: boolean = false;

  constructor(public publicService: PublicService) {
    this.initializeFunction();
  }

  initializeFunction() {
    if (this.publicService.isLoggedIn) {
    }
  }

  showHideInventoryList() {
    if (this.isInventory === true) {
      this.isInventory = false;
    } else {
      this.isInventory = true;
    }
  }
}
