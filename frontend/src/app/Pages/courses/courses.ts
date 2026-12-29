import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../Core/Services/course-service';
import { TRACKS } from '../../Core/tracks';
import { CourseDto } from '../../Models/course-dto';
import { CourseCard } from '../../Shared/Components/course-card/course-card';
import { PaginationComponent } from '../../Shared/Components/pagination/pagination.component';

@Component({
  imports: [FormsModule, CourseCard, PaginationComponent],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  private courseService = inject(CourseService);
  private router = inject(Router);

  readonly tracks = TRACKS;
  courses = signal<CourseDto[]>([]);
  currentPage = signal(1);
  totalPages = signal(1);
  totalCount = signal(0);
  loading = signal(false);
  errorMessage = signal<string | null>(null);
  category = signal<string | null>(null);

  search = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  constructor() {
    // The track lives in the URL (/courses?category=QA) so it can be linked to
    inject(ActivatedRoute)
      .queryParamMap.pipe(takeUntilDestroyed())
      .subscribe((params) => {
        this.category.set(params.get('category'));
        this.loadCourses();
      });
  }

  loadCourses(page = 1): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    const filters = {
      search: this.search,
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
      category: this.category(),
    };
    this.courseService.getAllCourses(page, 12, filters).subscribe({
      next: (response) => {
        this.courses.set(response.items);
        this.currentPage.set(response.page);
        this.totalPages.set(Math.max(1, response.totalPages));
        this.totalCount.set(response.totalCount);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('We could not load the courses. Check your connection and try again.');
        this.loading.set(false);
      },
    });
  }

  selectTrack(category: string | null): void {
    this.router.navigate(['/courses'], { queryParams: { category } });
  }

  clearFilters(): void {
    this.search = '';
    this.minPrice = null;
    this.maxPrice = null;
    if (this.category()) this.selectTrack(null);
    else this.loadCourses();
  }
}
