import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../Services/auth';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  // console.log(route);
  // console.log(state);

  const authService = inject(Auth);
  const router = inject(Router);
  if(!authService.isLoggedIn())
    return router.createUrlTree(['/login']);
  if(!authService.isAdmin())
  {
    return router.createUrlTree(['courses'])
  }

  return true;
};
