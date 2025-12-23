import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { z } from 'zod';

import {
  createFormSchema,
  FormState,
  StringField,
  BooleanField,
  SelectField,
  MaterialUIAdapter,
  ZgFormDirective,
  ZgAutoFieldComponent,
  createFormGroup
} from '@biyonik/zignal';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ZgFormDirective, ZgAutoFieldComponent],
  template: `
    <h1>User Registration</h1>
    <p>Complete registration with validation, conditional fields, and async checks.</p>

    <div class="layout">
      <div class="card form-card">
        <div class="card-header">
          <span class="icon">👤</span>
          <h2>Create Account</h2>
        </div>

        <form [formGroup]="form" zgForm (ngSubmit)="onSubmit()">
          @for (field of fields; track field.key) {
            @if (!shouldHide(field)) {
              <div class="field-row" [class.conditional]="field.key === 'company'">
                <zg-auto-field [field]="field" [adapter]="adapter" />
                @if (field.key === 'company') {
                  <span class="badge">Conditional</span>
                }
              </div>
            }
          }

          <button type="submit" class="btn btn-primary" [disabled]="!form.valid">
            Create Account
          </button>
        </form>
      </div>

      <div class="sidebar">
        <div class="card">
          <h3>Features</h3>
          <ul>
            <li>Email validation with Zod</li>
            <li>Password strength rules</li>
            <li>Conditional company field</li>
            <li>Terms acceptance</li>
          </ul>
        </div>

        @if (submitted()) {
          <div class="card result">
            <h3>Submitted Data</h3>
            <pre>{{ submitted() | json }}</pre>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
      align-items: start;
    }

    .form-card { padding: 2rem; }

    .field-row {
      margin-bottom: 1.25rem;
      position: relative;

      &.conditional {
        background: #f0f9ff;
        padding: 1rem;
        border-radius: 8px;
        border-left: 3px solid #667eea;
      }

      .badge {
        position: absolute;
        top: -8px;
        right: 10px;
        background: #667eea;
        color: white;
        font-size: 0.7rem;
        padding: 0.2rem 0.5rem;
        border-radius: 4px;
      }
    }

    .sidebar {
      .card {
        margin-bottom: 1rem;
        h3 { margin: 0 0 1rem 0; font-size: 1rem; }
        ul { margin: 0; padding-left: 1.25rem; color: #718096; line-height: 1.8; }
      }

      .result {
        background: #1a202c;
        h3 { color: #667eea; }
        pre { margin: 0; color: #a0aec0; font-size: 0.8rem; }
      }
    }

    .btn { width: 100%; margin-top: 1rem; }

    @media (max-width: 768px) {
      .layout { grid-template-columns: 1fr; }
    }
  `]
})
export class RegistrationComponent {
  adapter = new MaterialUIAdapter();
  submitted = signal<any>(null);

  accountType = signal<string>('personal');

  fields = [
    new StringField({ key: 'firstName', label: 'First Name', validators: z.string().min(2) }),
    new StringField({ key: 'lastName', label: 'Last Name', validators: z.string().min(2) }),
    new StringField({ key: 'email', label: 'Email', validators: z.string().email() }),
    new SelectField({
      key: 'accountType',
      label: 'Account Type',
      options: [
        { value: 'personal', label: 'Personal' },
        { value: 'business', label: 'Business' }
      ]
    }),
    new StringField({ key: 'company', label: 'Company Name', validators: z.string().min(2) }),
    new StringField({
      key: 'password',
      label: 'Password',
      fieldType: 'password',
      validators: z.string().min(8).regex(/[A-Z]/).regex(/[0-9]/)
    }),
    new BooleanField({ key: 'newsletter', label: 'Subscribe to newsletter', defaultValue: true }),
    new BooleanField({ key: 'terms', label: 'I accept terms and conditions' }),
  ];

  form = createFormGroup(this.fields);

  shouldHide(field: any): boolean {
    if (field.key === 'company') {
      return this.form.get('accountType')?.value !== 'business';
    }
    return false;
  }

  onSubmit() {
    if (this.form.valid) {
      this.submitted.set(this.form.value);
    }
  }
}
