import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AccountService } from '../services/account.service';
import { PublicService } from '../services/public.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private accountService: AccountService,private publicService: PublicService) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((err) => {
        if (err.status === 401) {
          // message
          this.publicService.presentAlert('Unauthorised user');
          // auto logout if 401 response returned from api
          this.accountService.logout();
        }

        else if (err.status ===501) {
          //message
          let errorMessage='The requested feature is not supported by the application. Please try again later or contact support for assistance.';
          this.publicService.presentAlert(errorMessage);
        }
        const error = err.error.message || err.statusText;
        return throwError(error);
      })
    );
  }
}
