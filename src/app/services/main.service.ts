import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { PublicService } from './public.service';

@Injectable({
  providedIn: 'root',
})
export class MainService {
  constructor(private http: HttpClient, public publicService: PublicService) {
    const httpOptions = {
      headers: new HttpHeaders({
        Accept: 'application/json, text/plain',
        'Content-Type': 'application/json',
      }),
    };
  }

  // items apis
  // createItems(data){
  // return this.http.post(`${environment.apiUrl}/`)
  // }

  getPDF(customerId, date): Observable<any> {
    this.publicService.loadingPresent();
    return this.http
      .get(`${environment.apiUrl}/print?date=${date}&customer=${customerId}`, {
        responseType: 'text',
      })
      .pipe(
        map((data) => {
          this.publicService.dismiss();
          return data;
        }),
        catchError((err): any => {
          this.publicService.dismiss();
          console.error('err', err);
        })
      );
  }

  // stock items

  getItemsCreated(
    searchText,
    orderdirs,
    orderBy,
    pagesizes,
    page,
    customValue
  ): Promise<any> {
    return this.http
      .get(
        `${environment.apiUrl}/products?` +
          'searchtext=' +
          searchText +
          '&orderdirs=' +
          orderdirs +
          '&orderBy=' +
          orderBy +
          '&pagesizes=' +
          pagesizes +
          '&page=' +
          page +
          '&select=' +
          customValue,
        { observe: 'response' }
      )
      .toPromise();
  }

  getStockitemDetails(stockId): Promise<any> {
    return this.http
      .get(`${environment.apiUrl}/product/show` + stockId)
      .toPromise();
  }

  deleteItem(ids) {
    return this.http
      .delete(`${environment.apiUrl}/product/delete` + ids)
      .toPromise();
  }

  addNewItem(data) {
    return this.http.post(`${environment.apiUrl}/product`, data).toPromise();
  }

  // sold items
  orderedItems(
    searchText,
    orderdirs,
    orderBy,
    pagesizes,
    page,
    customValue
  ): Promise<any> {
    const httpOptions = {
      headers: new HttpHeaders({
        Accept: 'application/json, text/plain',
        'Content-Type': 'application/json',
      }),
    };
    return this.http
      .get(
        `${environment.apiUrl}/itemsells/search?` +
          'searchtext=' +
          searchText +
          '&orderdirs=' +
          orderdirs +
          '&orderBy=' +
          orderBy +
          '&pagesizes=' +
          pagesizes +
          '&page=' +
          page +
          '&select=' +
          customValue,
        { observe: 'response' }
      )
      .toPromise();
  }

  addSoldItem(data) {
    const httpOptions = {
      headers: new HttpHeaders({
        // Accept: 'application/json',
        'Content-Type': 'application/json',
      }),
    };
    return this.http
      .post(`${environment.apiUrl}/itemsell`, data, httpOptions)
      .toPromise();
  }

  deleteSoldItem(ids) {
    return this.http
      .delete(`${environment.apiUrl}/itemsell/` + ids)
      .toPromise();
  }

  // customerlist
  getCustomersList(
    searchText,
    orderdirs,
    orderBy,
    pagesizes,
    page,
    customValue
  ): Promise<any> {
    return this.http
      .get(
        `${environment.apiUrl}/customers/search?` +
          'searchtext=' +
          searchText +
          '&orderdirs=' +
          orderdirs +
          '&orderBy=' +
          orderBy +
          '&pagesizes=' +
          pagesizes +
          '&page=' +
          page +
          '&select=' +
          customValue,
        { observe: 'response' }
      )
      .toPromise();
  }

  getCustomerDetails(customerId): Promise<any> {
    return this.http
      .get(`${environment.apiUrl}/customer/` + customerId)
      .toPromise();
  }

  deleteCustomer(ids) {
    return this.http
      .delete(`${environment.apiUrl}/customer/` + ids)
      .toPromise();
  }
  // getCustomersList(): Promise<any> {
  //   return this.http.get(`${environment.apiUrl}/customer`).toPromise();
  // }

  addCustomer(data) {
    return this.http.post(`${environment.apiUrl}/customer`, data).toPromise();
  }

  // due khaata api
  checkPreviousDue(data) {
    return this.http
      .post(`${environment.apiUrl}/checkpreviousdue`, data)
      .toPromise();
  }

  getDueListByBillAndCustomer(customerId, billId): Promise<any> {
    return this.http
      .get(
        `${environment.apiUrl}/due/getdue?` +
          'customerId=' +
          customerId +
          '&billId=' +
          billId
      )
      .toPromise();
  }

  dueBookPayZero(billId): Promise<any> {
    return this.http.get(`${environment.apiUrl}/duebook` + billId).toPromise();
  }

  payDue(data, billId) {
    return this.http
      .post(`${environment.apiUrl}/duebook/${billId}`, data)
      .toPromise();
  }

  getDuelistByCustomer(id): Promise<any> {
    return this.http
      .get(`${environment.apiUrl}/customerwiseduelist/` + id)
      .toPromise();
  }

  getBillByCustomer(id): Promise<any> {
    return this.http.get(`${environment.apiUrl}/bill/` + id).toPromise();
  }

  // /due/getdue?customerId=1&billId=10
  getTotalofeachOrder(code, date): Promise<any> {
    return this.http
      .get(`${environment.apiUrl}/totalorder?code=${code}&date=${date}`)
      .toPromise();
  }

  getSummaryByBillAndDate(billId, date) {
    return this.http
      .get(
        `${environment.apiUrl}/summary/search?bill_id=${billId}&date=${date}`
      )
      .toPromise();
  }

  getSummaryDetailsFromTo(dateFrom, dateTo): Promise<any> {
    return this.http
      .get(
        `${environment.apiUrl}/summary/search?` +
          'from=' +
          dateFrom +
          '&to=' +
          dateTo,
        { observe: 'response' }
      )
      .toPromise();
  }

  getOrderSummaryFromTo(dateFrom, dateTo): Promise<any> {
    return this.http
      .get(
        `${environment.apiUrl}/order/summary?from=` +
          dateFrom +
          '&to=' +
          dateTo,
        { observe: 'response' }
      )
      .toPromise();
  }

  getProfitLossDetailsFromTo(dateFrom, dateTo): Promise<any> {
    return this.http
      .get(
        `${environment.apiUrl}/profitloss/search?` +
          'from=' +
          dateFrom +
          '&to=' +
          dateTo,
        { observe: 'response' }
      )
      .toPromise();
  }
}
