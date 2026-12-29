import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { apiErrorMessage } from '../../../Core/api-error';
import { Auth } from '../../../Core/Services/auth';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);
  readonly returnUrl = inject(ActivatedRoute).snapshot.queryParamMap.get('returnUrl');
  readonly registered = inject(ActivatedRoute).snapshot.queryParamMap.has('registered');
  submitting = signal(false);
  serverError = signal('');

  loginform = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    rememberDevice: [true],
  });

  submit() {
    if (this.loginform.invalid) {
      this.loginform.markAllAsTouched();
      return;
    }

    this.serverError.set('');
    this.submitting.set(true);
    const { email, password, rememberDevice } = this.loginform.getRawValue();

    this.authService.login({ email, password }, rememberDevice).subscribe({
      next: () => {
        if (this.authService.isAdmin()) this.router.navigate(['/admin']);
        else if (this.returnUrl?.startsWith('/') && !this.returnUrl.startsWith('//'))
          this.router.navigateByUrl(this.returnUrl);
        else this.router.navigate(['courses']);
      },
      error: (err) => {
        this.submitting.set(false);
        if (err.status === 401 || err.status === 400) {
          this.serverError.set('The email or password is not correct.');
        } else {
          this.serverError.set(apiErrorMessage(err, 'We could not log you in. Please try again.'));
        }
      },
    });

  }
}
