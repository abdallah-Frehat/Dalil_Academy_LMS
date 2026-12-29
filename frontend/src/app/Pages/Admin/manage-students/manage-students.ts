import { Component, OnInit, inject, signal } from '@angular/core';
import { StudentsService } from '../../../services/students.service';
import { StudentDto } from '../../../Models/studentDto';
import { PaginationComponent } from '../../../Shared/Components/pagination/pagination.component';

@Component({
  selector: 'app-manage-students',
  standalone: true,
  imports: [PaginationComponent],
  templateUrl: './manage-students.html',
  styleUrl: './manage-students.css',
})
export class ManageStudents implements OnInit {
  private studentsService = inject(StudentsService);

  students = signal<StudentDto[]>([]);
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);
  totalCount = signal<number>(0);
  totalPages = signal<number>(1);
  loading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.loadStudents(1);
  }

  loadStudents(page: number): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.studentsService.getStudents(page, this.pageSize()).subscribe({
      next: (res) => {
        // this.students.set([]);
        this.students.set(res.items ?? []);
        this.currentPage.set(res.page);
        this.totalCount.set(res.totalCount ?? 0);
        this.totalPages.set(res.totalPages || 1);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load students.');
        this.loading.set(false);
      },
    });
  }

  onPageChange(page: number): void {
    if (page < 1 || page > this.totalPages() || page === this.currentPage()) {
      return;
    }
    this.loadStudents(page);
  }
}
