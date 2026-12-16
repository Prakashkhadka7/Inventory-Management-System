import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AccountService } from 'src/app/services/account.service';
import { PublicService } from 'src/app/services/public.service';
import { createPublicServiceMock, testUser } from 'src/testing/mocks';
import { LoginPage } from './login.page';

describe('LoginPage', () => {
  let fixture: ComponentFixture<LoginPage>;
  let accountService: { userValue: unknown; login: jest.Mock };
  let router: { navigate: jest.Mock };
  let publicService: ReturnType<typeof createPublicServiceMock>;

  const createPage = () => {
    TestBed.configureTestingModule({
      declarations: [LoginPage],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: AccountService, useValue: accountService },
        { provide: Router, useValue: router },
        { provide: PublicService, useValue: publicService },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: {} } } },
      ],
      // Ionic tags aren't under test here, only the form and its logic.
      schemas: [NO_ERRORS_SCHEMA],
    });
    fixture = TestBed.createComponent(LoginPage);
    fixture.detectChanges();
    return fixture.componentInstance;
  };

  const fillIn = (email: string, password: string) => {
    const el: HTMLElement = fixture.nativeElement;
    const type = (selector: string, value: string) => {
      const input = el.querySelector<HTMLInputElement>(selector);
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    type('input[name="username"]', email);
    type('input[name="password"]', password);
    el.querySelector<HTMLButtonElement>('button[type="submit"]').click();
  };

  beforeEach(() => {
    accountService = { userValue: null, login: jest.fn() };
    router = { navigate: jest.fn().mockResolvedValue(true) };
    publicService = createPublicServiceMock();
  });

  it('logs in and opens the dashboard with valid credentials', () => {
    accountService.login.mockReturnValue(of(testUser));
    createPage();

    fillIn('admin', 'secret');

    expect(accountService.login).toHaveBeenCalledWith({ email: 'admin', password: 'secret' });
    expect(router.navigate).toHaveBeenCalledWith(['/dashboard']);
    expect(publicService.dismiss).toHaveBeenCalled();
  });

  it('shows the API error and stays on the page when login fails', () => {
    accountService.login.mockReturnValue(throwError('Invalid credentials'));
    createPage();

    fillIn('admin', 'wrong');

    expect(publicService.presentAlert).toHaveBeenCalledWith('Invalid credentials');
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('does not call the API when the username is empty', () => {
    createPage();

    fillIn('', 'secret');

    expect(accountService.login).not.toHaveBeenCalled();
  });

  it('does not call the API when the password is empty', () => {
    createPage();

    fillIn('admin', '');

    expect(accountService.login).not.toHaveBeenCalled();
  });

  it('redirects to the home page if the user is already logged in', () => {
    accountService.userValue = testUser;
    createPage();

    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });
});
