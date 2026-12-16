import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { createPublicServiceMock } from 'src/testing/mocks';
import { AccountService } from '../services/account.service';
import { PublicService } from '../services/public.service';
import { ErrorInterceptor } from './error.interceptor';

describe('ErrorInterceptor', () => {
  const url = '/api/items';
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let accountService: { logout: jest.Mock };
  let publicService: ReturnType<typeof createPublicServiceMock>;

  beforeEach(() => {
    accountService = { logout: jest.fn() };
    publicService = createPublicServiceMock();
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: AccountService, useValue: accountService },
        { provide: PublicService, useValue: publicService },
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
      ],
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  const requestAndFail = (body: unknown, status: number, statusText: string) => {
    let error: unknown;
    http.get(url).subscribe({ error: (e) => (error = e) });
    httpMock.expectOne(url).flush(body, { status, statusText });
    return error;
  };

  it('logs the user out and warns them when the API answers 401', () => {
    requestAndFail({ message: 'Token expired' }, 401, 'Unauthorized');

    expect(publicService.presentAlert).toHaveBeenCalledWith('Unauthorised user');
    expect(accountService.logout).toHaveBeenCalled();
  });

  it('shows a "not supported" message for 501 without logging out', () => {
    requestAndFail({}, 501, 'Not Implemented');

    expect(publicService.presentAlert).toHaveBeenCalledWith(
      expect.stringContaining('not supported')
    );
    expect(accountService.logout).not.toHaveBeenCalled();
  });

  it("passes the API's error message on to the page", () => {
    expect(requestAndFail({ message: 'Stock too low' }, 422, 'Unprocessable Entity')).toBe(
      'Stock too low'
    );
    expect(accountService.logout).not.toHaveBeenCalled();
  });

  it('falls back to the status text when the API sends no message', () => {
    expect(requestAndFail({}, 500, 'Server Error')).toBe('Server Error');
  });
});
