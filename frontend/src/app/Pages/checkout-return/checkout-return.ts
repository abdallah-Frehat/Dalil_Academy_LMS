import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EnrollmentService } from '../../Core/Services/enrollment-service';
import { Cart } from '../../services/cart';

// PayPal sends the student back here with ?token=<order id>
@Component({
  imports: [RouterLink],
  selector: 'app-checkout-return',
  styles: '.empty { max-width: 560px; margin: 40px auto; } .icon { font-size: 3rem; margin-bottom: 12px; color: var(--green); }',
  template: `
    <div class="container page">
      <div class="empty" role="status">
        @switch (state()) {
          @case ('working') {
            <h1>Confirming your payment…</h1>
            <p>Please keep this page open.</p>
          }
          @case ('done') {
            <span class="icon" aria-hidden="true">check_circle</span>
            <h1>You’re enrolled</h1>
            <p>The payment went through and the course is in your list.</p>
            <a routerLink="/my-courses" class="btn">Go to My courses</a>
          }
          @case ('failed') {
            <h1>Payment not completed</h1>
            <p>PayPal did not confirm the payment. You can start it again from the course page.</p>
            <a routerLink="/courses" class="btn">Browse courses</a>
          }
          @case ('unknown') {
            <h1>We couldn’t confirm the payment</h1>
            <p>Check My courses before you pay again. If the course isn’t there, retry the confirmation.</p>
            <button type="button" class="btn" (click)="capture()">Retry confirmation</button>
          }
        }
      </div>
    </div>
  `,
})
export class CheckoutReturn implements OnInit {
  private enrollments = inject(EnrollmentService);
  private cart = inject(Cart);
  private orderId = inject(ActivatedRoute).snapshot.queryParamMap.get('token');
  state = signal<'working' | 'done' | 'failed' | 'unknown'>('working');

  ngOnInit(): void {
    this.capture();
  }

  capture(): void {
    if (!this.orderId) {
      this.state.set('failed');
      return;
    }
    this.state.set('working');
    this.enrollments.captureOrder(this.orderId).subscribe({
      next: () => {
        this.state.set('done');
        this.enrollments.getMine().subscribe({
          next: (items) =>
            items
              .filter((e) => e.status === 'Active')
              .forEach((e) => this.cart.removeFromCart(e.courseId)),
          error: () => {},
        });
      },
      error: (err) => this.state.set(err.status === 400 || err.status === 404 ? 'failed' : 'unknown'),
    });
  }
}
