import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ContactService } from '../../../Core/Services/contact-service';
import { ContactMessage } from '../../../Models/contact-dto';
import { PaginationComponent } from '../../../Shared/Components/pagination/pagination.component';

@Component({
  imports: [DatePipe, PaginationComponent],
  selector: 'app-manage-messages',
  styles: `
    h1 { font-size: 1.8rem; }
    ul { display: grid; gap: 14px; margin-bottom: 20px; }
    .top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; }
    .from, time { color: var(--muted); font-size: 0.92rem; }
    .text { margin-top: 12px; white-space: pre-line; overflow-wrap: anywhere; }
  `,
  template: `
    <header class="page-head"><h1>Messages</h1></header>
    @if (loading()) {
      <p class="loading" role="status">Loading messages…</p>
    } @else if (error()) {
      <div class="notice notice--error" role="alert">
        We could not load the messages.
        <button type="button" class="btn btn--line btn--sm" (click)="load(page())">Try again</button>
      </div>
    } @else {
      <ul>
        @for (m of messages(); track m.id) {
          <li class="card card--pad">
            <div class="top">
              <h3>{{ m.subject }}</h3>
              <time [attr.datetime]="m.createdAt">{{ m.createdAt | date: 'medium' }}</time>
            </div>
            <p class="from">{{ m.name }}, <a [href]="'mailto:' + m.email">{{ m.email }}</a>, {{ m.phoneNumber }}</p>
            <p class="text">{{ m.message }}</p>
          </li>
        } @empty {
          <li class="empty"><h3>No messages yet</h3><p>Messages from the contact page arrive here.</p></li>
        }
      </ul>
      @if (totalPages() > 1) {
        <app-pagination [currentPage]="page()" [totalPages]="totalPages()" (pageChange)="load($event)" />
      }
    }
  `,
})
export class ManageMessages implements OnInit {
  private service = inject(ContactService);
  messages = signal<ContactMessage[]>([]);
  page = signal(1);
  totalPages = signal(1);
  loading = signal(true);
  error = signal(false);

  ngOnInit(): void {
    this.load(1);
  }

  load(page: number): void {
    this.loading.set(true);
    this.error.set(false);
    this.service.getPaged(page).subscribe({
      next: (res) => {
        this.messages.set(res.items);
        this.page.set(res.page);
        this.totalPages.set(Math.max(1, res.totalPages));
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
