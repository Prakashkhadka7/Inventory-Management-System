import { PublicService } from './services/public.service';
import { Component } from '@angular/core';
import { MenuController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor(public publicService: PublicService) {
    this.initializeFunction();
  }
  initializeFunction() {
    if (this.publicService.isLoggedIn) {
    }
  }
}
