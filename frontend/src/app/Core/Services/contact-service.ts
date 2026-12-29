import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ContactMessage, CreateContactMessage } from '../../Models/contact-dto';
import { PaginatedResponse } from '../../Models/paginatedResponce';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/Contact`;

  send(message: CreateContactMessage) {
    return this.http.post<void>(this.baseUrl, message);
  }

  getPaged(page: number, pageSize = 10) {
    return this.http.get<PaginatedResponse<ContactMessage>>(`${this.baseUrl}/paged`, {
      params: { page, pageSize },
    });
  }
}
