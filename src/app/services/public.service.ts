import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Injectable({
  providedIn: 'root',
})
export class PublicService {
  isLoggedIn = false;
  constructor(private alertCtrl: AlertController) {
    if (localStorage.accessToken) {
      this.isLoggedIn = true;
      console.log('Logged In value', this.isLoggedIn);
    }
  }

  async presentAlert(message) {
    const alert = await this.alertCtrl.create({
      cssClass: 'my-custom-class',
      header: 'Alert',
      subHeader: 'Subtitle',
      message,
      buttons: ['OK'],
    });

    await alert.present();

    const { role } = await alert.onDidDismiss();
    console.log('onDidDismiss resolved with role', role);
  }
}
