import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Auth } from '../Services/auth';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
  const token = authService.getToken();

  const baseUrl = environment.apiUrl.replace(/\/+$/, '');
  if (!token || !req.url.startsWith(baseUrl)) {
    return next(req);
  }

  const cloneRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  return next(cloneRequest).pipe(
    catchError((err: HttpErrorResponse) => {
      // The API no longer accepts this token, so ask the user to sign in again
      if (err.status === 401) authService.logOut();
      return throwError(() => err);
    })
  );
};
