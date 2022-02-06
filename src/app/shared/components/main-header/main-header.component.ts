import { Component, OnInit } from '@angular/core';
import { PopoverController } from '@ionic/angular';
import { PublicService } from '../../../services/public.service';
import { ProfilepopoverComponent } from '../profilepopover/profilepopover.component';

@Component({
  selector: 'app-main-header',
  templateUrl: './main-header.component.html',
  styleUrls: ['./main-header.component.css'],
})
export class MainHeaderComponent implements OnInit {
  constructor(
    public popoverController: PopoverController,
    public publicService: PublicService
  ) {
    console.log(this.publicService.showSideMenu);
  }
  currentColor: string = '#23195c';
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

  menuToggler() {
    this.publicService.showSideMenu = !this.publicService.showSideMenu;
    this.publicService.onToggle.emit('toggled');
    if (this.publicService.showSideMenu)
      this.publicService.customActivityListSelectOptions.cssClass =
        'custom-select-interface';
    else this.publicService.customActivityListSelectOptions.cssClass = '';
  }
}
