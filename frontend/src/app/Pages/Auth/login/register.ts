import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth } from '../../../Core/Services/auth';
import { apiErrorMessage } from '../../../Core/api-error';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './login.css',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  private router = inject(Router);
  readonly returnUrl = inject(ActivatedRoute).snapshot.queryParamMap.get('returnUrl');
  serverError = signal('');
  submitting = signal(false);

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: ['', [Validators.required, Validators.maxLength(15)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.serverError.set('');
    this.submitting.set(true);

    this.authService.register({ ...this.form.getRawValue(), roles: 'Student' }).subscribe({
      next: () => 
        this.router.navigate(['/login'], {
          queryParams: { registered: 1, returnUrl: this.returnUrl },
        }),
      error: (err) => {
        this.serverError.set(apiErrorMessage(err, 'We could not create the account. Please try again.'));
        this.submitting.set(false);
      },
    });
  }
}
