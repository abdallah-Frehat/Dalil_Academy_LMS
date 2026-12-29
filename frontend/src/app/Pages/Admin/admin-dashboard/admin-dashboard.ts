import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReportService } from '../../../Core/Services/report-service';
import { ReportSummary } from '../../../Models/report-dto';
import { PaymentsTable } from '../payments-table/payments-table';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, PaymentsTable],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  private reports = inject(ReportService);
  summary = signal<ReportSummary | null>(null);
  error = signal(false);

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
