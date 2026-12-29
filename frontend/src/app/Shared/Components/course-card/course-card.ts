import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseDto } from '../../../Models/course-dto';
import { trackOf } from '../../../Core/tracks';
import { FavoritesService } from '../../../services/favorites.service';
import { CourseCover } from '../course-cover/course-cover';

@Component({
  selector: 'app-course-card',
  imports: [CurrencyPipe, RouterLink, CourseCover],
  styleUrl: './course-card.css',
  templateUrl: './course-card.html',
})
export class CourseCard {
  favorites = inject(FavoritesService);
  course = input.required<CourseDto>();
  track = computed(() => trackOf(this.course().category));
  isFavorite = computed(() => this.favorites.favorites().some((c) => c.id === this.course().id));

  toggleFavorite(): void {
    const { id, title, price } = this.course();
    this.favorites.toggleFavorite({ id, title, price });
  }
}
