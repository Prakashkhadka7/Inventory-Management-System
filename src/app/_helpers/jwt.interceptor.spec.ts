import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from 'src/environments/environment';
import { AccountService } from '../services/account.service';
import { JwtInterceptor } from './jwt.interceptor';

describe('JwtInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let accountService: { userValue: unknown };

  beforeEach(() => {
    accountService = { userValue: null };
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: AccountService, useValue: accountService },
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('adds the bearer token to API requests when the user is logged in', () => {
    accountService.userValue = { token: 'abc123' };

    http.get(`${environment.apiUrl}/items`).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/items`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc123');
    req.flush([]);
  });

  it('never sends the token to other domains', () => {
    accountService.userValue = { token: 'abc123' };

    http.get('https://example.com/data').subscribe();

    const req = httpMock.expectOne('https://example.com/data');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });

  it('sends no Authorization header when the user is logged out', () => {
    http.get(`${environment.apiUrl}/items`).subscribe();

    const req = httpMock.expectOne(`${environment.apiUrl}/items`);
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush([]);
  });
});
