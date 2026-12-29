import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../Core/Services/auth';
import { Checkout } from '../../Core/Services/checkout';
import { CourseService } from '../../Core/Services/course-service';
import { EnrollmentService } from '../../Core/Services/enrollment-service';
import { trackOf } from '../../Core/tracks';
import { CourseDto } from '../../Models/course-dto';
import { Cart } from '../../services/cart';
import { CourseCover } from '../../Shared/Components/course-cover/course-cover';

@Component({
  imports: [CurrencyPipe, RouterOutlet, RouterLink, RouterLinkActive, CourseCover],
  selector: 'app-course-details',
  styleUrl: './course-details.css',
  templateUrl: './course-details.html',
})
export class CourseDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private courseService = inject(CourseService);
  private enrollmentService = inject(EnrollmentService);
  auth = inject(Auth);
  cart = inject(Cart);
  checkout = inject(Checkout);

  courseId = this.route.snapshot.paramMap.get('id');
  course = signal<CourseDto | null>(null);
  errorMessage = signal<string | null>(null);
  enrolled = signal(false);
  track = computed(() => trackOf(this.course()?.category));

  ngOnInit(): void {
    this.checkout.error.set(null);
    this.courseService.getCourseById(Number(this.courseId)).subscribe({
      next: (course) => this.course.set(course),
      error: (err) =>
        this.errorMessage.set(
          err.status === 404 ? 'This course does not exist or was removed.' : 'We could not load this course.'
        ),
    });

    if (this.auth.isLoggedIn() && !this.auth.isAdmin()) {
      this.enrollmentService.getMine().subscribe({
        next: (items) =>
          this.enrolled.set(
            items.some(
              (e) => e.courseId === Number(this.courseId) && (e.status === 'Active' || e.status === 'Completed')
            )
          ),
        error: () => {}, // the API still blocks buying the same course twice
      });
    }
  }

  addToCart(course: CourseDto): void {
    const { id, title, price, category } = course;
    this.cart.addToCart({ id, title, price, category: category ?? undefined });
  }
}
