import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { AuthResponce, LoginRequest } from '../../Models/LoginRequest';
import { environment } from '../../../environments/environment';
import { RegisterDto } from '../../Models/RegisterDto';
import { tap } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Service()
export class Auth {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly baseUrl = `${environment.apiUrl}/Auth`;

  private session = signal<AuthResponce | null>(
    typeof localStorage !== 'undefined'
      ? JSON.parse(localStorage.getItem('session') ?? sessionStorage.getItem('session') ?? 'null')
      : null
  );

  readonly currentSession = this.session.asReadonly();

  // remember = false keeps the session only until the browser tab is closed
  login(body: LoginRequest, remember = true) {
    return this.http.post<AuthResponce>(`${this.baseUrl}/login`, body).pipe(
      tap((response) => {
        this.session.set(response);
        if (typeof localStorage !== 'undefined') {
          (remember ? sessionStorage : localStorage).removeItem('session');
          (remember ? localStorage : sessionStorage).setItem('session', JSON.stringify(response));
        }
      })
    );
  }

  register(body: RegisterDto) {
    return this.http.post<RegisterDto>(`${this.baseUrl}/register`, body);
  }

  isLoggedIn(): boolean {
    const value = this.session();
    return !!value && Date.parse(value.expiresAt) > Date.now();
  }

  getToken(): string | null {
    return this.isLoggedIn() ? this.session()!.token : null;
  }

  logOut(): void {
    this.session.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('session');
      sessionStorage.removeItem('session');
    }
    this.router.navigate(['/login']);
  }

  payload = computed(() => {
    const token = this.session()?.token;
    if (!token) return null;
    try {
      return jwtDecode<Record<string, unknown>>(token);
    } catch {
      return null;
    }
  });

  role = computed(() => this.payload()?.['role']);
  isAdmin = computed(() => this.role() == 'Admin');
}
