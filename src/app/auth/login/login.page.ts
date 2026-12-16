import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { first } from 'rxjs/operators';
import { AccountService } from '../../services/account.service';
import { PublicService } from '../../services/public.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  loginForm: FormGroup;
  loading = false;
  submitted = false;
  returnUrl: string;
  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private accountService: AccountService,
    public publicService: PublicService
  ) {
    // redirect to home if already logged in
    if (this.accountService.userValue) {
      this.router.navigate(['/']);
    }
  }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', Validators.required],
      password: ['', Validators.required],
    });

    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams.returnUrl || '/';
  }

  onSubmit() {
    this.submitted = true;
    // Both fields are required in the form definition, so trust its validity.
    if (this.loginForm.invalid) {
      return;
    }
    this.publicService.loadingPresent();
    this.accountService
      .login(this.loginForm.value)
      .pipe(first())
      .subscribe(
        (data) => {
          this.publicService.dismiss();
          this.router.navigate(['/dashboard']);
        },
        (error) => {
          this.publicService.presentAlert(error);
          this.publicService.dismiss();
        }
      );
  }
}
