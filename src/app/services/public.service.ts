import { EventEmitter, Injectable } from '@angular/core';
import {
  AlertController,
  LoadingController,
  ToastController,
} from '@ionic/angular';
import { DateFormatter } from 'angular-nepali-datepicker';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PublicService {
  public showIonApp: boolean = false;
  isLoading: boolean = false;
  currentPage = 0;
  currentListPage = 0;
  orderBy = '';
  orderdirs = '';
  isLoggedIn = false;
  searchText: string = '';
  searchTextValue: Subject<any> = new Subject();
  loadingIndicator: boolean = false;
  pageLimitOptions = [{ value: 20 }, { value: 50 }, { value: 100 }];
  showSideMenu: boolean = true;
  public onToggle: EventEmitter<any> = new EventEmitter<any>();
  public onResize: EventEmitter<any> = new EventEmitter<any>();

  constructor(
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private loadingController: LoadingController
  ) {
    if (localStorage.accessToken) {
      this.isLoggedIn = true;
    }
  }

  formatter: DateFormatter = (date) => {
    return `${date.year}/${date.month + 1}/${date.day}`;
  };

  dateConverter(value) {
    if (value) {
      let formattedDate = `${value.year}/${value.month + 1}/${value.day}`;
      return formattedDate;
    }
  }

  reversedDateConverter(value) {
    if (value) {
      let temp = value.split('/');
      let formattedDate = {
        year: parseInt(temp[0], 10),
        month: parseInt(temp[1], 10),
        day: parseInt(temp[2], 10),
      };
      return formattedDate;
    }
  }

  log(e) {
    console.log(e);
  }
  dismiss() {
    this.loadingIndicator = false;
  }

  loadingPresent() {
    this.loadingIndicator = true;
  }

  async presentAlert(message) {
    const alert = await this.alertCtrl.create({
      cssClass: 'my-custom-class',
      header: 'Alert',
      message,
      buttons: ['OK'],
    });

    await alert.present();

    const { role } = await alert.onDidDismiss();
  }

  // async alertBeforeConfirmation(){
  //     const alert = await this.alertCtrl.create({
  //       cssClass: 'my-custom-class',
  //       header: 'Confirm!',
  //       message: 'Message <strong>text</strong>!!!',
  //       buttons: [
  //         {
  //           text: 'Cancel',
  //           role: 'cancel',
  //           cssClass: 'secondary',
  //           // id: 'cancel-button',
  //             handler: () => {
  //               reject("Cancel");
  //         }, {
  //           text: 'Okay',
  //           // id: 'confirm-button',
  //           handler: () => {
  //             console.log('Confirm Okay');
  //           }
  //         }
  //       ]
  //     });

  //     await alert.present();
  // }
  async presentToast(message) {
    let toast = await this.toastCtrl.create({
      message: message,
      duration: 2500,
      cssClass: 'custom-toast',
      position: 'top',
    });

    await toast.present();
    await toast.onDidDismiss();
  }

  alertBeforeConfirmation() {
    return new Promise(async (resolve, reject) => {
      const alert = await this.alertCtrl.create({
        header: 'Delete Alert',
        message: 'Are you sure you want to delete these items?',
        buttons: [
          {
            text: 'Yes',
            handler: async () => {
              resolve('Yes');
            },
          },
          {
            text: 'No',
            role: 'cancel',
            cssClass: 'secondary',
            handler: () => {
              reject('Cancel');
            },
          },
        ],
      });
      await alert.present();
    });
  }

  // Scroll to error element (with class name: 'ng-invalid')
  scrollintoToError(): void {
    let firstElementWithError = document.querySelector('input.ng-invalid');
    if (!firstElementWithError)
      firstElementWithError = document.querySelector('textarea.ng-invalid');
    if (!firstElementWithError)
      firstElementWithError = document.querySelector('ion-select.ng-invalid');
    this.scrollTo(firstElementWithError);
  }

  scrollTo(el: Element): void {
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  async presentLoadingWithOptions() {
    const loading = await this.loadingController.create({
      spinner: 'crescent',
      duration: 500000,
      message: 'Click the backdrop to dismiss early...',
      translucent: true,
      cssClass: 'custom-class custom-loading',
      backdropDismiss: true,
    });
    await loading.present();

    const { role, data } = await loading.onDidDismiss();
  }

  customActivityListSelectOptions: any = {
    cssClass: 'custom-select-interface',
  };

  customActivityListUrgencySelectOptions: any = {
    cssClass: 'custom-urgency-select-interface',
  };
}
