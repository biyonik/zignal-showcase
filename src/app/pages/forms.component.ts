import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { z } from 'zod';

// Zignal imports
import {
  createFormSchema,
  FormSchema,
  FormState,
  StringField,
  NumberField,
  BooleanField,
  SelectField,
  DateField,
  NativeUIAdapter,
  MaterialUIAdapter,
  ZgFormDirective,
  ZgFieldDirective,
  ZgErrorsComponent,
  ZgAutoFieldComponent,
  createFormGroup,
  zodValidator
} from '@biyonik/zignal';

@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ZgFormDirective,
    ZgFieldDirective,
    ZgErrorsComponent,
    ZgAutoFieldComponent
  ],
  template: `
    <h1>Form Gallery</h1>
    <p>Explore Zignal form field types with Native and Material adapters.</p>

    <div class="adapter-toggle">
      <button [class.active]="adapter() === 'native'" (click)="adapter.set('native')">Native HTML</button>
      <button [class.active]="adapter() === 'material'" (click)="adapter.set('material')">Angular Material</button>
    </div>

    <div class="grid-2">
      <!-- Text Fields -->
      <div class="card">
        <div class="card-header">
          <span class="icon">📝</span>
          <h2>Text Fields</h2>
        </div>

        <form [formGroup]="textForm" zgForm>
          @for (field of textFields; track field.key) {
            <div class="field-row">
              <zg-auto-field [field]="field" [adapter]="currentAdapter" />
            </div>
          }
        </form>

        <div class="code-block">
          <pre>{{ textCode }}</pre>
        </div>
      </div>

      <!-- Selection Fields -->
      <div class="card">
        <div class="card-header">
          <span class="icon">☑️</span>
          <h2>Selection Fields</h2>
        </div>

        <form [formGroup]="selectForm" zgForm>
          @for (field of selectFields; track field.key) {
            <div class="field-row">
              <zg-auto-field [field]="field" [adapter]="currentAdapter" />
            </div>
          }
        </form>

        <div class="code-block">
          <pre>{{ selectCode }}</pre>
        </div>
      </div>

      <!-- Number Fields -->
      <div class="card">
        <div class="card-header">
          <span class="icon">🔢</span>
          <h2>Number Fields</h2>
        </div>

        <form [formGroup]="numberForm" zgForm>
          @for (field of numberFields; track field.key) {
            <div class="field-row">
              <zg-auto-field [field]="field" [adapter]="currentAdapter" />
            </div>
          }
        </form>
      </div>

      <!-- Date Fields -->
      <div class="card">
        <div class="card-header">
          <span class="icon">📅</span>
          <h2>Date Fields</h2>
        </div>

        <form [formGroup]="dateForm" zgForm>
          @for (field of dateFields; track field.key) {
            <div class="field-row">
              <zg-auto-field [field]="field" [adapter]="currentAdapter" />
            </div>
          }
        </form>
      </div>
    </div>
  `,
  styles: [`
    .adapter-toggle {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 2rem;
      padding: 0.5rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);

      button {
        flex: 1;
        padding: 0.75rem;
        border: none;
        background: transparent;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.2s;

        &.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-weight: 600;
        }
      }
    }

    .field-row {
      margin-bottom: 1rem;
    }

    .code-block {
      margin-top: 1rem;
      pre { font-size: 0.75rem; }
    }
  `]
})
export class FormsComponent {
  adapter = signal<'native' | 'material'>('material');

  nativeAdapter = new NativeUIAdapter();
  materialAdapter = new MaterialUIAdapter();

  get currentAdapter() {
    return this.adapter() === 'native' ? this.nativeAdapter : this.materialAdapter;
  }

  // Text fields
  textFields = [
    new StringField({ key: 'name', label: 'Name', placeholder: 'Enter your name' }),
    new StringField({ key: 'email', label: 'Email', placeholder: 'your@email.com', validators: z.string().email() }),
    new StringField({ key: 'password', label: 'Password', fieldType: 'password', placeholder: '••••••••' }),
  ];

  textForm = createFormGroup(this.textFields);

  // Selection fields
  selectFields = [
    new SelectField({
      key: 'country',
      label: 'Country',
      options: [
        { value: 'tr', label: 'Turkey' },
        { value: 'us', label: 'USA' },
        { value: 'uk', label: 'UK' },
      ]
    }),
    new BooleanField({ key: 'agree', label: 'I agree to terms' }),
  ];

  selectForm = createFormGroup(this.selectFields);

  // Number fields
  numberFields = [
    new NumberField({ key: 'age', label: 'Age', min: 0, max: 120 }),
    new NumberField({ key: 'quantity', label: 'Quantity', min: 1, max: 100 }),
  ];

  numberForm = createFormGroup(this.numberFields);

  // Date fields
  dateFields = [
    new DateField({ key: 'birthDate', label: 'Birth Date' }),
    new DateField({ key: 'startDate', label: 'Start Date' }),
  ];

  dateForm = createFormGroup(this.dateFields);

  textCode = `new StringField({
  key: 'email',
  label: 'Email',
  validators: z.string().email()
})`;

  selectCode = `new SelectField({
  key: 'country',
  label: 'Country',
  options: [
    { value: 'tr', label: 'Turkey' },
    { value: 'us', label: 'USA' }
  ]
})`;
}
