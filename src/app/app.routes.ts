import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./pages/home.component').then(m => m.HomeComponent) },
  { path: 'forms', loadComponent: () => import('./pages/forms.component').then(m => m.FormsComponent) },
  { path: 'registration', loadComponent: () => import('./pages/registration.component').then(m => m.RegistrationComponent) },
  { path: 'checkout', loadComponent: () => import('./pages/checkout.component').then(m => m.CheckoutComponent) },
];
