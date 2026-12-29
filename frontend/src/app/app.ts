import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { Header } from './Layout/header/header';
import { Footer } from './Layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private router = inject(Router);

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  private normalizedUrl = computed(() =>
    (this.currentUrl() || '').split(/[?#]/)[0]
  );

  showPublicShell = computed(() => {
    const url = this.normalizedUrl();
    return !url.startsWith('/admin') && !url.startsWith('/login') && !url.startsWith('/register');
  });
}
