import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-suppliers',
  templateUrl: './suppliers.page.html',
  styleUrls: ['./suppliers.page.scss'],
})
export class SuppliersPage implements OnInit {
  itemsSelected : any;
  constructor(public publicService: PublicService,private router:Router) { }

  ngOnInit() {
  }

  search(){

  }

  addSupplier(){
    this.router.navigate(['/supplier/' + 0]);
  }

  delete(){

  }

}
