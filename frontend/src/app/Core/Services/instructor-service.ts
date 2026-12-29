import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { InstructorDto } from '../../Models/instructorDto';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class InstructorService {
  private http = inject(HttpClient);
  private readonly baseurl = `${environment.apiUrl}/Instructors`;

  getAllInstructor() {
    return this.http.get<InstructorDto[]>(this.baseurl);
  }

  create(instructor: Omit<InstructorDto, 'id'>) {
    return this.http.post<InstructorDto>(this.baseurl, instructor);
  }

  update(id: number, instructor: Omit<InstructorDto, 'id'>) {
    return this.http.put<void>(`${this.baseurl}/${id}`, instructor);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.baseurl}/${id}`);
  }
}
