import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ReportSummary } from '../../Models/report-dto';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private http = inject(HttpClient);

  getSummary() {
    return this.http.get<ReportSummary>(`${environment.apiUrl}/Reports/summary`);
  }
}
