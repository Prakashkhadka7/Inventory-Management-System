/* eslint-disable @angular-eslint/use-lifecycle-interface */
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import {
  ColumnMode,
  DatatableComponent,
  SelectionType,
} from '@swimlane/ngx-datatable';
import { Subject, Subscription } from 'rxjs';
import { Page } from '../models/page';
import { MainService } from '../services/main.service';
import { PublicService } from '../services/public.service';

@Component({
  selector: 'app-sold-items',
  templateUrl: './sold-items.page.html',
  styleUrls: ['./sold-items.page.scss'],
})
export class SoldItemsPage implements OnInit {
  @ViewChild('table', { static: false }) table: DatatableComponent;
  page = new Page();
  ColumnsWidth: any = [];
  preventClick: boolean = true;
  // columns = [{ prop: 'items_name' }, { name: 'Gender' }, { name: 'Company' }];
  isLoading: boolean = false;

  showPage: boolean = false;
  rows = [];
  selected = [];
  currentPageLimit: number;
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  itemsSelected: any[] = [];
  searchSubscription: Subscription;
  searchEvent: Subject<any>;

  constructor(
    public publicService: PublicService,
    private mainService: MainService,
    private router: Router
  ) {
    this.page.pageNumber = 0;
    this.page.size = 20;
    this.page.orderBy = 'id';
    this.page.orderDir = 'asc';
    this.searchEvent = this.publicService.searchTextValue;
  }

  ngOnInit(): void {
    // this.setPage({ offset: this.page.pageNumber },'');
    // this.adjustColumnWidth();
    // if (this.searchEvent) {
    //   this.searchSubscription = this.searchEvent.subscribe((event) => {
    //     this.setPage({ offset: 0 }, event);
    //     this.publicService.searchText = event;
    //   });
    // }
    // setTimeout(() => {
    //   this.setPage({ offset: this.page.pageNumber }, '');
    // }, 0);
  }

  ionViewDidEnter() {
    this.searchEvent = this.publicService.searchTextValue;

    setTimeout(() => {
      this.setPage({ offset: this.page.pageNumber }, '');
    }, 0);
    this.showPage = true;
  }

  ionViewDidLeave() {
    this.showPage = false;
    if (this.table) {
      this.table.selected = [];
    }
    this.itemsSelected = [];
  }
  async addSoldItem() {
    this.router.navigate(['/solditem/' + 0]);
  }

  ngOnDestroy() {
    this.publicService.currentListPage = 0;
    this.publicService.searchText = '';
  }

  adjustColumnWidth() {
    if (this.table && window.innerWidth > 800) {
      let tableWidth = this.table._innerWidth - 30;
      this.ColumnsWidth.CustomerId = (20 / 100) * tableWidth;
      this.ColumnsWidth.ItemSellId = (20 / 100) * tableWidth;
      this.ColumnsWidth.Quantity = (20 / 100) * tableWidth;
      this.ColumnsWidth.Dateofentry = (20 / 100) * tableWidth;
      this.ColumnsWidth.Amount = (20 / 100) * tableWidth;
    }
    if (this.table && window.innerWidth < 800) {
      let tableWidth = this.table._innerWidth - 30;
      this.ColumnsWidth.CustomerId = (10 / 100) * tableWidth;
      this.ColumnsWidth.ItemSellId = (10 / 100) * tableWidth;
      this.ColumnsWidth.Quantity = (20 / 100) * tableWidth;
      this.ColumnsWidth.Dateofentry = (25 / 100) * tableWidth;
      this.ColumnsWidth.Amount = (20 / 100) * tableWidth;
    }
  }

  public onLimitChange(limit: any): void {
    this.page.size = parseInt(limit.value, 10);
    this.setPage({ offset: 0 }, '');
  }

  onActivate(event) {
    if (event.type == 'click' && event.cellIndex != 0 && event.cellIndex < 5) {
      if (this.preventClick) {
        this.router.navigate(['/solditem/' + event.row.id]);
      }
    }
    if (event.type == 'checkbox') {
      this.preventClick = false;
      setTimeout(() => {
        this.preventClick = true;
      }, 500);
    }
  }

  delete() {
    var tempCsv = this.itemsSelected.join(',');
    this.publicService
      .alertBeforeConfirmation()
      .then(async (res) => {
        try {
          await this.mainService.deleteItem(tempCsv);
          this.publicService.dismiss();
          this.setPage(
            { offset: this.page.pageNumber },
            this.publicService.searchText
          );
        } catch (error) {
          this.publicService.dismiss();
        }
      })
      .catch((err) => {
        // this.publicService.log(err, this.publicService.LOG);
      });
  }

  onSelect(event) {
    let selected = [];
    event.selected.forEach((element) => {
      selected.push(element.id);
    });
    this.itemsSelected = selected;
    console.log(this.itemsSelected);
  }

  setPage(pageInfo, searchText) {
    this.publicService.loadingPresent();

    this.publicService.currentPage = pageInfo.offset;
    this.page.pageNumber = pageInfo.offset;
    if (this.table) {
      this.table.offset = this.page.pageNumber;
    }
    this.mainService
      .orderedItems(
        searchText,
        this.page.orderDir,
        this.page.orderBy,
        this.page.size,
        this.page.pageNumber + 1,
        ''
      )
      .then(async (res) => {
        console.log(this.page.totalElements);
        this.rows = res.body.data;
        console.log(this.rows);
        this.page.totalElements = res.headers.get('total-count');
        // this.table.messages.emptyMessage = 'label-ItemUnavailable';
        this.table.selected = [];
        this.adjustColumnWidth();
        if (
          !this.table.element.className.includes('border-header border-footer')
        )
          this.table.element.className += ' border-header border-footer';
        // this.publicService.log(this.rows, this.publicService.LOG);
        this.publicService.dismiss();
      })
      .catch((err) => {
        this.publicService.dismiss();
        // this.publicService.log(err, this.publicService.ERROR);
      });
    this.adjustColumnWidth();
    this.isLoading = false;
  }

  search() {
    // this.publicService.searchText.
    this.publicService.searchTextValue.next(this.publicService.searchText);
    this.setPage(
      { offset: 0 },
      this.publicService.searchText && this.publicService.searchText != ''
        ? this.publicService.searchText
        : ''
    );
  }

  async onSort(event) {
    const sort = event.sorts[0];
    this.page.orderBy = sort.prop.toLowerCase();
    this.page.orderDir = sort.dir;
    this.setPage(
      { offset: this.page.pageNumber },
      this.publicService.searchText
    );
  }
}
