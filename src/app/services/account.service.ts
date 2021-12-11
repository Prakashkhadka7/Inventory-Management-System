import { PublicService } from 'src/app/services/public.service';
import { Injectable, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from 'src/environments/environment';
import { User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class AccountService {
  userSubject: BehaviorSubject<User>;
  user: Observable<User>;

  constructor(
    private router: Router,
    private http: HttpClient,
    private ngZone: NgZone,
    public publicService: PublicService
  ) {
    this.userSubject = new BehaviorSubject<User>(
      JSON.parse(localStorage.getItem('user'))
    );
    this.user = this.userSubject.asObservable();
  }

  public get userValue(): User {
    return this.userSubject.value;
  }

  login(data) {
    return this.http.post(`${environment.apiUrl}/api/auth/signin`, data).pipe(
      map((user: any) => {
        // store user details and jwt token in localStorage  to keep user logged in between page refreshes
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('accessToken', JSON.stringify(user.accessToken));
        this.userSubject.next(user);
        this.publicService.isLoggedIn = true;
        return user;
      })
    );
  }

  logout() {
    // remove user from localStorage storage and set current user to null
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    this.userSubject.next(null);
    this.publicService.isLoggedIn = false;
    // this.router.navigate(['login'], { replaceUrl: true });
    this.ngZone.run(() =>
      this.router.navigate(['/login'], { replaceUrl: true })
    );
  }

  // register(user: User) {
  //   return this.http.post(`${environment.apiUrl}/users/register`, user);
  // }

  // getAll() {
  //   return this.http.get<User[]>(`${environment.apiUrl}/users`);
  // }

  // getById(id: string) {
  //   return this.http.get<User>(`${environment.apiUrl}/users/${id}`);
  // }

  // update(id, params) {
  //   return this.http.put(`${environment.apiUrl}/users/${id}`, params).pipe(
  //     map((x) => {
  //       // update stored user if the logged in user updated their own record
  //       if (id === this.userValue.id) {
  //         // update localStorage storage
  //         const user = { ...this.userValue, ...params };
  //         localStorage.setItem('user', JSON.stringify(user));

  //         // publish updated user to subscribers
  //         this.userSubject.next(user);
  //       }
  //       return x;
  //     })
  //   );
  // }

  // delete(id: string) {
  //   return this.http.delete(`${environment.apiUrl}/users/${id}`).pipe(
  //     map((x) => {
  //       // auto logout if the logged in user deleted their own record
  //       if (id === this.userValue.id) {
  //         this.logout();
  //       }
  //       return x;
  //     })
  //   );
  // }
}
