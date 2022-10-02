/* eslint-disable @angular-eslint/use-lifecycle-interface */
import { animate, style, transition, trigger } from '@angular/animations';
import { Component, HostListener } from '@angular/core';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { LoadingController, Platform } from '@ionic/angular';
import { MainService } from './services/main.service';
import { PublicService } from './services/public.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  animations: [
    trigger('loadingAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('100ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        style({ opacity: 1 }),
        animate('100ms', style({ opacity: 0 })),
      ]),
    ]),
    trigger('alertMessageAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('100ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        style({ opacity: 1 }),
        animate('100ms', style({ opacity: 0 })),
      ]),
    ]),
  ],
})
export class AppComponent {
  date: string;
  isInventory: boolean = false;
  size: string = 'sm';
  callEventLargeScreen = true;
  callEventSmallScreen = true;
  menuItems: Array<any> = [
    {
      menuName: 'Dashboard',
      route: 'dashboard',
      iconName: 'grid',
    },
    {
      menuName: 'Stored Items',
      route: 'stockitems',
      iconName: 'storefront',
    },
    {
      menuName: 'Orders',
      route: 'solditems',
      iconName: 'bag-check',
    },
    {
      menuName: 'Due Calculation',
      route: 'duekhaata',
      iconName: 'newspaper',
    },
    {
      menuName: 'Customers',
      route: 'customers',
      iconName: 'people',
    },
    // {
    //   menuName: 'Suppliers',
    //   route: 'suppliers',
    //   iconName: 'cart',
    // },
    {
      menuName: 'Customers Statement',
      route: 'total-calculations',
      iconName: 'calculator',
    },
    {
      menuName: 'Summary',
      route: 'summary',
      iconName: 'reader-outline',
    },
    {
      menuName: 'Accounting',
      route: 'profit-loss',
      iconName: 'receipt-outline',
    },
    {
      menuName: 'Bill Printing',
      route: 'billprint',
      iconName: 'print',
    },
  ];

  constructor(
    public publicService: PublicService,
    public loadingController: LoadingController,
    private mainService: MainService,
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar
  ) {
    this.initializeFunction();
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });
  }

  initializeFunction() {
    if (this.publicService.isLoggedIn) {
    }
    // this.platform.ready().then(() => {
    //   this.statusBar.styleDefault();
    //   this.splashScreen.hide();
    // });

    // this.publicService.presentLoadingWithOptions();
  }

  showHideInventoryList() {
    if (this.isInventory === true) {
      this.isInventory = false;
    } else {
      this.isInventory = true;
    }
  }

  ngOnInit(): void {
    if (window.innerWidth > 800) {
      this.publicService.showSideMenu = true;
      this.publicService.customActivityListSelectOptions.cssClass =
        'custom-select-interface';
    } else {
      this.publicService.customActivityListSelectOptions.cssClass = '';
      this.publicService.showSideMenu = false;
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    if (window.innerWidth > 800) {
      if (this.callEventLargeScreen) {
        this.publicService.onResize.emit('resize');
        this.callEventLargeScreen = false;
        this.callEventSmallScreen = true;
      }
      this.publicService.showSideMenu = true;
      this.publicService.customActivityListSelectOptions.cssClass =
        'custom-select-interface';
      this.publicService.customActivityListUrgencySelectOptions.cssClass =
        'custom-select-interface';
    } else {
      if (this.callEventSmallScreen) {
        this.publicService.onResize.emit('resize');
        this.callEventSmallScreen = false;
        this.callEventLargeScreen = true;
      }
      this.publicService.customActivityListSelectOptions.cssClass = '';
      this.publicService.customActivityListUrgencySelectOptions.cssClass = '';
      this.publicService.showSideMenu = false;
    }
  }

  menuToggler() {
    if (this.publicService.showSideMenu == true) {
      this.publicService.showSideMenu = false;
    } else {
      this.publicService.showSideMenu = true;
    }
    this.publicService.onToggle.emit('toggled');
  }
}
