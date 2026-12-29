import { Component, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RecentPayment } from '../../../Models/report-dto';

@Component({
  selector: 'app-payments-table',
  imports: [CurrencyPipe, DatePipe],
  template: `
    @if (payments().length) {
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr><th>Course</th><th>Student</th><th>Date</th><th>Status</th><th class="num">Amount</th></tr>
          </thead>
          <tbody>
            @for (p of payments(); track p.id) {
              <tr>
                <td><strong>{{ p.courseTitle }}</strong></td>
                <td>{{ p.studentEmail }}</td>
                <td>{{ p.createdAt | date: 'mediumDate' }}</td>
                <td>
                  <span class="tag" [class.tag--ok]="p.status === 'Completed'" [class.tag--wait]="p.status === 'Pending'" [class.tag--bad]="p.status === 'Failed'">{{ p.status }}</span>
                </td>
                <td class="num">{{ p.amountUsd | currency: 'USD' }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    } @else {
      <p style="padding: 8px 16px 24px; color: var(--muted)">No payments yet. They appear here when a student starts a checkout.</p>
    }
  `,
})
export class PaymentsTable {
  payments = input.required<RecentPayment[]>();
}
