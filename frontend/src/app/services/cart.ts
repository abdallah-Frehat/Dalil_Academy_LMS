import { Injectable, computed, effect, signal } from '@angular/core';

export interface CartCourse {
  id: number;
  title: string;
  price: number;
  category?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private readonly storageKey = 'dalil_course_cart';

  cart = signal<CartCourse[]>(this.loadFromStorage());

  cartCount = computed(() => this.cart().length);

  totalPrice = computed(() =>
    this.cart().reduce((sum, course) => sum + course.price, 0)
  );

  constructor() {
    effect(() => {
      const currentCart = this.cart();
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.storageKey, JSON.stringify(currentCart));
      }
    });
  }

  addToCart(course: CartCourse) {
    this.cart.update((items) => {
      const exists = items.some((item) => item.id === course.id);
      if (exists) {
        return items;
      }
      return [...items, course];
    });
  }

  removeFromCart(courseId: number) {
    this.cart.update((items) => items.filter((item) => item.id !== courseId));
  }

  clearCart() {
    this.cart.set([]);
  }

  isInCart(courseId: number): boolean {
    return this.cart().some((item) => item.id === courseId);
  }

  private loadFromStorage(): CartCourse[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as CartCourse[]) : [];
    } catch {
      return [];
    }
  }
}