import { Injectable, computed, effect, signal } from '@angular/core';

export interface CourseItem {
  id: number;
  title: string;
  price: number;
  category?: string;
}

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly favoritesSignal = signal<CourseItem[]>(this.load());

  readonly favorites = this.favoritesSignal.asReadonly();
  readonly totalFavorites = computed(() => this.favoritesSignal().length);

  constructor() {
    effect(() => {
      const value = JSON.stringify(this.favoritesSignal());
      if (typeof localStorage !== 'undefined') localStorage.setItem('dalil_favorites', value);
    });
  }

  private load(): CourseItem[] {
    try {
      return JSON.parse(localStorage.getItem('dalil_favorites') ?? '[]');
    } catch {
      return [];
    }
  }

  isFavorite(courseId: number): boolean {
    return this.favoritesSignal().some((course) => course.id === courseId);
  }

  addToFavorites(course: CourseItem): boolean {
    if (this.isFavorite(course.id)) {
      return false;
    }

    this.favoritesSignal.update((current) => [...current, course]);
    return true;
  }

  removeFromFavorites(courseId: number): void {
    this.favoritesSignal.update((current) =>
      current.filter((course) => course.id !== courseId)
    );
  }

  toggleFavorite(course: CourseItem): void {
    if (this.isFavorite(course.id)) {
      this.removeFromFavorites(course.id);
    } else {
      this.addToFavorites(course);
    }
  }

  clearFavorites(): void {
    this.favoritesSignal.set([]);
  }
}