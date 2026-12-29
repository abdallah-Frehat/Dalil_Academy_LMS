import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentDto } from '../Models/studentDto';
import { PaginatedResponse } from '../Models/paginatedResponce';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class StudentsService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/Students/paged`;

  getStudents(page: number, pageSize = 10): Observable<PaginatedResponse<StudentDto>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<PaginatedResponse<StudentDto>>(this.url, { params });
  }
}
