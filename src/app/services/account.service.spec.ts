import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { createPublicServiceMock, testUser } from 'src/testing/mocks';
import { AccountService } from './account.service';
import { PublicService } from './public.service';

describe('AccountService', () => {
  let http: HttpTestingController;
  let router: { navigate: jest.Mock };
  let publicService: ReturnType<typeof createPublicServiceMock>;

  const setup = () => {
    router = { navigate: jest.fn().mockResolvedValue(true) };
    publicService = createPublicServiceMock();
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: Router, useValue: router },
        { provide: PublicService, useValue: publicService },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    return TestBed.inject(AccountService);
  };

  beforeEach(() => localStorage.clear());
  afterEach(() => http.verify());

  it('starts logged out when nothing is stored', () => {
    expect(setup().userValue).toBeNull();
  });

  it('restores the logged-in user from localStorage after a page refresh', () => {
    localStorage.setItem('user', JSON.stringify(testUser));
    expect(setup().userValue).toEqual(testUser);
  });

  it('posts credentials to the login endpoint and stores the user and token', () => {
    const service = setup();
    let result: unknown;

    service.login({ email: 'admin', password: 'secret' }).subscribe((u) => (result = u));

    const req = http.expectOne(`${environment.apiUrl}/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ email: 'admin', password: 'secret' });
    req.flush(testUser);

    expect(result).toEqual(testUser);
    expect(service.userValue).toEqual(testUser);
    expect(JSON.parse(localStorage.getItem('user'))).toEqual(testUser);
    expect(localStorage.getItem('accessToken')).toBe('test-token');
    expect(publicService.isLoggedIn).toBe(true);
  });

  it('stores nothing when the API rejects the login', () => {
    const service = setup();
    const onError = jest.fn();

    service.login({ email: 'admin', password: 'wrong' }).subscribe({ error: onError });
    http.expectOne(`${environment.apiUrl}/login`).flush(
      { message: 'Invalid credentials' },
      { status: 422, statusText: 'Unprocessable Entity' }
    );

    expect(onError).toHaveBeenCalled();
    expect(service.userValue).toBeNull();
    expect(localStorage.getItem('accessToken')).toBeNull();
  });

  it('clears the session and sends the user to /login on logout', () => {
    localStorage.setItem('user', JSON.stringify(testUser));
    localStorage.setItem('accessToken', 'test-token');
    const service = setup();

    service.logout();

    expect(service.userValue).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(publicService.isLoggedIn).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith(['/login'], { replaceUrl: true });
  });
});
