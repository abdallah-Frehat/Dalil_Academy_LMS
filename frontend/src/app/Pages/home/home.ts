import { afterNextRender, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../Core/Services/course-service';
import { CourseDto } from '../../Models/course-dto';
import { CourseCard } from '../../Shared/Components/course-card/course-card';
import { Hero } from '../hero/hero';
import { Feature } from '../feature/feature';
import { About } from '../about/about';
import { Pricing } from '../pricing/pricing';
import { Clients } from '../clients/clients';

@Component({
  imports: [Hero, Feature, About, Pricing, Clients, CourseCard, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private courseService = inject(CourseService);
  courses = signal<CourseDto[]>([]);

  constructor() {
    // Browser only: this page is prerendered at build time, when the API is not available
    afterNextRender(() =>
      this.courseService.getAllCourses(1, 3).subscribe({
        next: (page) => this.courses.set(page.items),
        error: () => {}, // the section stays hidden
      })
    );
  }
}
