import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="hero">
      <h1>Zignal</h1>
      <p class="tagline">Signal-first, schema-driven form library for Angular 17+</p>
      <p class="desc">Build powerful forms with Zod validation, Angular Signals, and flexible UI adapters.</p>
      <div class="actions">
        <a routerLink="/forms" class="btn btn-primary">Explore Forms</a>
        <a href="https://github.com/biyonik/zignal" target="_blank" class="btn btn-secondary">GitHub</a>
      </div>
    </div>

    <div class="features">
      @for (feature of features; track feature.title) {
        <div class="feature-card">
          <span class="icon">{{ feature.icon }}</span>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.desc }}</p>
        </div>
      }
    </div>

    <div class="demos">
      <h2>Live Demos</h2>
      <div class="demo-grid">
        <a routerLink="/forms" class="demo-card">
          <span class="icon">📋</span>
          <h3>Form Gallery</h3>
          <p>All form field types with Native and Material UI</p>
        </a>
        <a routerLink="/registration" class="demo-card">
          <span class="icon">👤</span>
          <h3>Registration</h3>
          <p>Conditional fields, validation, async checks</p>
        </a>
        <a routerLink="/checkout" class="demo-card">
          <span class="icon">🛒</span>
          <h3>Checkout</h3>
          <p>Multi-step form with payment options</p>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .hero {
      text-align: center;
      padding: 3rem 0;

      h1 {
        font-size: 3.5rem;
        font-weight: 800;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin: 0;
      }

      .tagline { font-size: 1.25rem; color: #4a5568; margin: 1rem 0; }
      .desc { color: #718096; margin-bottom: 2rem; }

      .actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
      }

      .btn-secondary {
        background: #e2e8f0;
        color: #4a5568;
        &:hover { background: #cbd5e0; }
      }
    }

    .features {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      margin: 3rem 0;
    }

    .feature-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);

      .icon { font-size: 2rem; }
      h3 { margin: 0.5rem 0; font-size: 1.1rem; }
      p { margin: 0; color: #718096; font-size: 0.9rem; }
    }

    .demos {
      margin-top: 3rem;

      h2 { text-align: center; margin-bottom: 2rem; }
    }

    .demo-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .demo-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      text-decoration: none;
      color: inherit;
      transition: all 0.2s;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0,0,0,0.15);
      }

      .icon { font-size: 2rem; }
      h3 { margin: 0.5rem 0; }
      p { margin: 0; color: #718096; font-size: 0.9rem; }
    }

    @media (max-width: 768px) {
      .features, .demo-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class HomeComponent {
  features = [
    { icon: '⚡', title: 'Signal-First', desc: 'Built with Angular Signals for reactive form state' },
    { icon: '🔒', title: 'Zod Validation', desc: 'Type-safe validation with Zod schemas' },
    { icon: '🎨', title: 'UI Adapters', desc: 'Native HTML or Angular Material' },
    { icon: '📦', title: 'Schema-Driven', desc: 'Define forms declaratively with JSON' },
    { icon: '🔄', title: 'Repeating Sections', desc: 'Dynamic arrays and repeatable fields' },
    { icon: '👁️', title: 'Conditional Fields', desc: 'Show/hide based on expressions' },
  ];
}
