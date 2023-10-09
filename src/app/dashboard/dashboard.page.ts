import { Component, OnInit } from '@angular/core';
import { LoadingController, PopoverController } from '@ionic/angular';
import { PublicService } from 'src/app/services/public.service';
import { ProfilepopoverComponent } from 'src/app/shared/components/profilepopover/profilepopover.component';
import { MainService } from './../services/main.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  base64Response: any;
  elementRef: any;
  renderer: any;
  constructor(
    public popoverController: PopoverController,
    public publicService: PublicService,
    public loadingController: LoadingController,
    public mainService: MainService
  ) {}

  ngOnInit(): void {
    // this.getPDF();
  }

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
  }

  processFileResponse(
    fileResponseData: any,
    fileName: string,
    render: string
  ): void {
    if (render === 'base64') {
      this.base64Response = fileResponseData;
      const binaryString = window.atob(fileResponseData);
      const bytes = new Uint8Array(binaryString.length);
      const binaryToBlob = bytes.map((byte, i) => binaryString.charCodeAt(i));
      const blob = new Blob([binaryToBlob], { type: 'application/pdf' });
      this.downloadFile(blob, fileName, render);
    } else {
      const blob = new Blob([fileResponseData], { type: 'application/pdf' });
      this.downloadFile(blob, fileName, render);
    }
  }

  private downloadFile(blob: any, fileName: string, renderer): void {
    // IE Browser
    // if (window.navigator && window.navigator.msSaveOrOpenBlob) {
    //   window.navigator.msSaveOrOpenBlob(blob, fileName);
    //   return;
    // }

    const nav = window.navigator as any;
    if (nav.msSaveOrOpenBlob) {
      nav.msSaveOrOpenBlob(blob, fileName);
      return;
    }
    // Other Browsers
    const url = (window.URL || window.webkitURL).createObjectURL(blob);
    const link = renderer.createElement('a');
    renderer.setAttribute(link, 'download', fileName);
    renderer.setAttribute(link, 'href', url);
    renderer.setAttribute(link, 'target', '_blank');
    renderer.appendChild(this.elementRef.nativeElement, link);
    link.click();
    this.renderer.removeChild(this.elementRef.nativeElement, link);

    setTimeout(() => {
      window.URL.revokeObjectURL(url);
    }, 1000);
  }
}
