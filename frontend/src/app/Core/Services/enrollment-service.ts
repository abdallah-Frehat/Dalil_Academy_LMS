import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CreateOrderResponse, MyEnrollment, PaymentDto } from '../../Models/enrollment-dto';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  getMine() {
    return this.http.get<MyEnrollment[]>(`${this.api}/Enrollments/me`);
  }

  getPayments(enrollmentId: number) {
    return this.http.get<PaymentDto[]>(`${this.api}/Enrollments/${enrollmentId}/payments`);
  }

  createOrder(courseId: number) {
    return this.http.post<CreateOrderResponse>(`${this.api}/Payments/create-order`, { courseId });
  }

  captureOrder(paypalOrderId: string) {
    return this.http.post<{ message: string }>(`${this.api}/Payments/capture-order`, {
      paypalOrderId,
    });
  }
}
