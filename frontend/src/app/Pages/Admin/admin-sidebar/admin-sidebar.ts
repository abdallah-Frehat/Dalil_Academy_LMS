import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './admin-sidebar.css',
  templateUrl: './admin-sidebar.html',
})
export class AdminSidebar {
  readonly links = [
    { path: '/admin/dashboard', icon: 'space_dashboard', label: 'Dashboard' },
    { path: '/admin/courses', icon: 'menu_book', label: 'Courses' },
    { path: '/admin/instructors', icon: 'co_present', label: 'Instructors' },
    { path: '/admin/students', icon: 'group', label: 'Students' },
    { path: '/admin/reports', icon: 'bar_chart', label: 'Reports' },
    { path: '/admin/messages', icon: 'mail', label: 'Messages' },
  ];
}
