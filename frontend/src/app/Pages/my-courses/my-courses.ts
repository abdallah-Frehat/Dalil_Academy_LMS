import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Checkout } from '../../Core/Services/checkout';
import { EnrollmentService } from '../../Core/Services/enrollment-service';
import { trackOf } from '../../Core/tracks';
import { MyEnrollment, PaymentDto } from '../../Models/enrollment-dto';
import { CourseCover } from '../../Shared/Components/course-cover/course-cover';

@Component({
  imports: [CurrencyPipe, DatePipe, RouterLink, CourseCover],
  selector: 'app-my-courses',
  styleUrl: './my-courses.css',
  templateUrl: './my-courses.html',
})
export class MyCourses implements OnInit {
  private service = inject(EnrollmentService);
  checkout = inject(Checkout);
  readonly trackOf = trackOf;

  items = signal<MyEnrollment[]>([]);
  loading = signal(true);
  error = signal(false);
  openId = signal<number | null>(null);
  payments = signal<PaymentDto[] | null>(null);
  paymentsError = signal(false);

  ngOnInit(): void {
    this.checkout.error.set(null);
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);
    this.service.getMine().subscribe({
      next: (items) => {
        this.items.set(items);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  togglePayments(id: number): void {
    this.payments.set(null);
    this.paymentsError.set(false);
    if (this.openId() === id) {
      this.openId.set(null);
      return;
    }
    this.openId.set(id);
    this.service.getPayments(id).subscribe({
      next: (list) => this.openId() === id && this.payments.set(list),
      error: () => this.openId() === id && this.paymentsError.set(true),
    });
  }
}
