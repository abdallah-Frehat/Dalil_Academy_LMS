import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ReportService } from '../../../Core/Services/report-service';
import { ReportSummary } from '../../../Models/report-dto';
import { PaymentsTable } from '../payments-table/payments-table';

@Component({
  imports: [CurrencyPipe, PaymentsTable],
  selector: 'app-manage-reports',
  styleUrl: './manage-reports.css',
  templateUrl: './manage-reports.html',
})
export class ManageReports implements OnInit {
  private reports = inject(ReportService);
  summary = signal<ReportSummary | null>(null);
  error = signal(false);
  maxEnrollments = computed(() =>
    Math.max(1, ...(this.summary()?.topCourses ?? []).map((c) => c.enrollments))
  );

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.error.set(false);
    this.reports.getSummary().subscribe({
      next: (summary) => this.summary.set(summary),
      error: () => this.error.set(true),
    });
  }
}
