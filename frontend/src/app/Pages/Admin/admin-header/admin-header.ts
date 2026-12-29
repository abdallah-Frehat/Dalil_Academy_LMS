import { Component, computed, inject, input, output } from '@angular/core';
import { Auth } from '../../../Core/Services/auth';

@Component({
  selector: 'app-admin-header',
  standalone: true,
  styleUrl: './admin-header.css',
  templateUrl: './admin-header.html',
})
export class AdminHeader {
  authService = inject(Auth);
  menuOpen = input(false);
  toggleMenu = output<void>();
  email = computed(() => String(this.authService.payload()?.['email'] ?? ''));
}
