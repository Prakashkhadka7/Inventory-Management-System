import { Component } from '@angular/core';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Platform } from '@ionic/angular';
import { MainService } from './services/main.service';
import { PublicService } from './services/public.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  isInventory: boolean = false;
  size: string = 'sm';
  constructor(
    public publicService: PublicService,
    private mainService: MainService,
    // this.initializeFunction();

    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar
  ) {
    this.initializeFunction();
  }

  initializeFunction() {
    if (this.publicService.isLoggedIn) {
    }
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });

    // this.publicService.presentLoadingWithOptions();
  }

  showHideInventoryList() {
    if (this.isInventory === true) {
      this.isInventory = false;
    } else {
      this.isInventory = true;
    }
  }
}
