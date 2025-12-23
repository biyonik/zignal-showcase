import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <div class="logo">
        <span class="logo-icon">⚡</span>
        <span class="logo-text">Zignal Showcase</span>
      </div>
      <nav>
        <a routerLink="/home" routerLinkActive="active">Home</a>
        <a routerLink="/forms" routerLinkActive="active">Form Gallery</a>
        <a routerLink="/registration" routerLinkActive="active">Registration</a>
        <a routerLink="/checkout" routerLinkActive="active">Checkout</a>
      </nav>
    </header>
    <main>
      <router-outlet />
    </main>
    <footer>
      Built with <strong>Zignal</strong> - Signal-first form library for Angular 17+
    </footer>
  `,
  styles: [`
    :host { display: flex; flex-direction: column; min-height: 100vh; }

    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      .logo-icon { font-size: 1.5rem; }
      .logo-text { font-size: 1.25rem; font-weight: 700; }
    }

    nav {
      display: flex;
      gap: 0.5rem;
      a {
        padding: 0.5rem 1rem;
        color: white;
        text-decoration: none;
        border-radius: 8px;
        transition: background 0.2s;
        &:hover { background: rgba(255,255,255,0.15); }
        &.active { background: rgba(255,255,255,0.25); font-weight: 600; }
      }
    }

    main { flex: 1; padding: 2rem; max-width: 1200px; margin: 0 auto; width: 100%; }

    footer {
      padding: 1rem;
      text-align: center;
      background: #2d3748;
      color: #a0aec0;
      strong { color: #667eea; }
    }
  `]
})
export class AppComponent {}
