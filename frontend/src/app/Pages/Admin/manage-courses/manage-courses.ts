import { Component, inject, OnInit, signal, TemplateRef } from '@angular/core';
import { CourseService } from '../../../Core/Services/course-service';
import { CourseDto } from '../../../Models/course-dto';
import { CourseForm } from '../../../Shared/Components/course-form/course-form';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CurrencyPipe } from '@angular/common';
import { CourseCover } from '../../../Shared/Components/course-cover/course-cover';
import { PaginationComponent } from '../../../Shared/Components/pagination/pagination.component';
import { trackOf } from '../../../Core/tracks';
import { apiErrorMessage } from '../../../Core/api-error';

@Component({
  selector: 'app-manage-courses',
  imports: [MatDialogModule, CurrencyPipe, CourseCover, PaginationComponent],
  templateUrl: './manage-courses.html',
  styleUrl: './manage-courses.css',
})
export class ManageCourses implements OnInit {
  private courseService = inject(CourseService);
  readonly dialog = inject(MatDialog);
  readonly trackOf = trackOf;

  courses = signal<CourseDto[]>([]);
  totalCount = signal<number>(0);
  totalPages = signal<number>(1);
  loading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(page: number = this.currentPage()): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.courseService.getAllCourses(page, this.pageSize()).subscribe({
      next: (response) => {
        this.courses.set(response.items);
        this.totalCount.set(response.totalCount);
        this.totalPages.set(Math.max(1, response.totalPages));
        this.currentPage.set(response.page);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading courses:', err);
        this.errorMessage.set('Failed to load courses from the server.');
        this.loading.set(false);
      },
    });
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(CourseForm, {
      width: '540px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      data: { mode: 'create' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.loadCourses();
    });
  }

  openUpdateDialog(id: number) {
    const dialogRef = this.dialog.open(CourseForm, {
      width: '540px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      data: { mode: 'edit', id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.loadCourses();
    });
  }

  deleteCourse(id: number) {
    this.courseService.deleteCourse(id).subscribe({
      next: () => this.loadCourses(),
      error: (err) =>
        this.errorMessage.set(
          apiErrorMessage(err, 'Failed to delete course. Please try again.')
        ),
    });
  }

  confirmDialog(course: CourseDto, template: TemplateRef<unknown>) {
    const dialogRef = this.dialog.open(template, { width: '420px', data: course });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) this.deleteCourse(course.id);
    });
  }
}
