import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { PaginatedResponse } from '../../Models/paginatedResponce';
import { CourseDto } from '../../Models/course-dto';
import { CreateCourseDto } from '../../Models/CreateCourse-dto';
import { UpdateCourseDto } from '../../Models/UpdateCourseDto';

export interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  startDate: Date;
  discount: number;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/Courses`;

  private courses = signal<Course[]>([
    {
      id: 1,
      name: 'Angular Fundamentals',
      price: 100,
      category: 'FS',
      description: 'Angular is a platform for building mobile and desktop web applications.',
      startDate: new Date('2023-10-01'),
      discount: 0.1,
      isActive: true,
    },
    {
      id: 2,
      name: 'Node.js & Express APIs',
      price: 80,
      category: 'FS',
      description: 'API development with Node.js and Express.',
      startDate: new Date('2023-10-01'),
      discount: 0.5,
      isActive: true,
    },
    {
      id: 3,
      name: 'HTML & CSS Mastery',
      price: 20,
      category: 'QA',
      description: 'HTML and CSS are the building blocks of the web.',
      startDate: new Date('2023-10-01'),
      discount: 0,
      isActive: false,
    },
    {
      id: 4,
      name: 'TypeScript Essentials',
      price: 120,
      category: 'Data',
      description: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript.',
      startDate: new Date('2023-10-01'),
      discount: 0.04,
      isActive: true,
    },
  ]);

  getAllCourses(
    page: number = 1,
    pageSize: number = 10,
    filters: { search?: string; minPrice?: number | null; maxPrice?: number | null; category?: string | null } = {}
  ) {
    const params: Record<string, string | number> = { page, pageSize };
    if (filters.search?.trim()) params['search'] = filters.search.trim();
    if (filters.minPrice != null) params['minPrice'] = filters.minPrice;
    if (filters.maxPrice != null) params['maxPrice'] = filters.maxPrice;

    if (filters.category) params['category'] = filters.category;

    return this.http.get<PaginatedResponse<CourseDto>>(`${this.baseUrl}/paged`, { params });
  }

  getCourses() {
    return this.courses.asReadonly();
  }

  addCourse(course: Course) {
    this.courses.update((value) => [...value, course]);
  }

  toCourseDto(course: Course, instructorName: string = 'Assigned Instructor'): CourseDto {
    return {
      id: course.id,
      title: course.name,
      price: course.price,
      instructorName,
      imageUrl: null,
    };
  }

 createCourseApi(course:CreateCourseDto) {
  return this.http.post<CourseDto>(this.baseUrl, course);
}
getCourseById(id: number) {
  return this.http.get<CourseDto>(`${this.baseUrl}/${id}`);
}

updateCourse(id: number, course: UpdateCourseDto) {
  return this.http.put<void>(`${this.baseUrl}/${id}`, course);
}
deleteCourse(id: number) {
  return this.http.delete<void>(`${this.baseUrl}/${id}`);
}

uploadImage(file: File) {
  const formData = new FormData();
  formData.append('file', file);
  return this.http.post<{ imageUrl: string }>(`${this.baseUrl}/upload-image`, formData);
}
}