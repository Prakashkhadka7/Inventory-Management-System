import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MainService {
  constructor(private http: HttpClient) {}

  // items apis
  // createItems(data){
  // return this.http.post(`${environment.apiUrl}/`)
  // }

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
        `${environment.apiUrl}/itemsadd/search?` +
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

  deleteItem(ids) {
    return this.http.delete(`${environment.apiUrl}/items/` + ids).toPromise();
  }

  addNewItem(data) {
    return this.http.post(`${environment.apiUrl}/items/`, data).toPromise();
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
    return this.http.post(`${environment.apiUrl}/itemsell/`, data).toPromise();
  }

  // customerlist
  getCustomersList(): Promise<any> {
    return this.http.get(`${environment.apiUrl}/customer`).toPromise();
  }
  // due khaata api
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

  payDue(data, billId) {
    return this.http
      .post(`${environment.apiUrl}/duebook/${billId}`, data)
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
}
