import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { authGuard } from './Core/Guards/auth-guard';
import { loginGuard } from './Core/Guards/login-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./Pages/Auth/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => import('./Pages/Auth/login/register').then((m) => m.Register),
  },
  {
    path: 'cart',
    loadComponent: () => import('./Pages/cart/cart').then((m) => m.CartPage),
  },
  {
    path: 'cart-demo',
    redirectTo: 'cart',
  },
  {
    path: 'my-courses',
    canActivate: [loginGuard],
    loadComponent: () => import('./Pages/my-courses/my-courses').then((m) => m.MyCourses),
  },
  {
    path: 'checkout/return',
    canActivate: [loginGuard],
    loadComponent: () =>
      import('./Pages/checkout-return/checkout-return').then((m) => m.CheckoutReturn),
  },
  {
    path: '',
    component: Home,
  },
  {
    path: 'contact',
    loadComponent: () => import('./Pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'about',
    loadComponent: () => import('./Pages/about/about').then((m) => m.About),
  },
  {
    path: 'feature',
    loadComponent: () => import('./Pages/feature/feature').then((m) => m.Feature),
  },
  {
    path: 'pricing',
    loadComponent: () => import('./Pages/pricing/pricing').then((m) => m.Pricing),
  },
  {
    path: 'courses',
    loadComponent: () => import('./Pages/courses/courses').then((m) => m.Courses),
  },
  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./Pages/course-details/course-details').then((m) => m.CourseDetails),
    loadChildren: () =>
      import('./Pages/course-details/course-details.routes').then((m) => m.courseDetailsRoutes),
  },
  {
    path: 'clients',
    loadComponent: () => import('./Pages/clients/clients').then((m) => m.Clients),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./Pages/Admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '**',
    loadComponent: () => import('./Pages/notfound/notfound').then((m) => m.NotFound),
  },
];
