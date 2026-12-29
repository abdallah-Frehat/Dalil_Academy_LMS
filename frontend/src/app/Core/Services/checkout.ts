import { DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { apiErrorMessage } from '../api-error';
import { Cart } from '../../services/cart';
import { Auth } from './auth';
import { EnrollmentService } from './enrollment-service';

// Starts the payment for one course: login, create the order, then go to PayPal
@Injectable({ providedIn: 'root' })
export class Checkout {
  private auth = inject(Auth);
  private router = inject(Router);
  private enrollments = inject(EnrollmentService);
  private cart = inject(Cart);
  private document = inject(DOCUMENT);

  readonly busyCourseId = signal<number | null>(null);
  readonly error = signal<string | null>(null);

  start(courseId: number): void {
    this.error.set(null);
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    this.busyCourseId.set(courseId);
    this.enrollments.createOrder(courseId).subscribe({
      next: (order) => {
        if (order.approvalUrl) {
          this.document.location.assign(order.approvalUrl);
          return;
        }
        this.busyCourseId.set(null);
        this.cart.removeFromCart(courseId);
        this.router.navigate(['/my-courses']);
      },
      error: (err) => {
        this.busyCourseId.set(null);
        this.error.set(apiErrorMessage(err, 'We could not start the payment. Please try again.'));
      },
    });
  }
}
