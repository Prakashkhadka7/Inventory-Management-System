import { Component, OnInit } from '@angular/core';
import { LoadingController, PopoverController } from '@ionic/angular';
import { PublicService } from 'src/app/services/public.service';
import { ProfilepopoverComponent } from 'src/app/shared/components/profilepopover/profilepopover.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  constructor(
    public popoverController: PopoverController,
    public publicService: PublicService,
    public loadingController: LoadingController
  ) {}
  ngOnInit(): void {}

  async presentPopover(ev: any) {
    const popover = await this.popoverController.create({
      component: ProfilepopoverComponent,
      cssClass: 'my-custom-class',
      showBackdrop: false,
      event: ev,
      translucent: true,
    });
    await popover.present();

    const { role } = await popover.onDidDismiss();
    console.log('onDidDismiss resolved with role', role);
  }
}
