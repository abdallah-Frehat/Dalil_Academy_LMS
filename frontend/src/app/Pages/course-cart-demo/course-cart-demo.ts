import { Component, inject } from '@angular/core';
import { Cart, CartCourse } from '../../services/cart';

@Component({
  selector: 'app-course-cart-demo',
  standalone: true,
  templateUrl: './course-cart-demo.html',
  styleUrl: './course-cart-demo.css',
})
export class CourseCartDemo {
  cartService = inject(Cart);

  availableCourses: CartCourse[] = [
    { id: 1, title: 'Angular 22 Signals Masterclass', price: 49, category: 'Frontend' },
    { id: 2, title: 'ASP.NET Core REST APIs', price: 59, category: 'Backend' },
    { id: 3, title: 'PostgreSQL & Database Design', price: 39, category: 'Database' },
  ];
}