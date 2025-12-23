import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';

// Zignal imports
import {
  createFormSchema,
  FormSchema,
  StringField,
  NumberField,
  BooleanField,
  SelectField,
  DateField,
  ZgFormDirective,
  ZgAutoFieldComponent,
  createFormGroup
} from '@biyonik/zignal';

@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ZgFormDirective,
    ZgAutoFieldComponent
  ],
  template: `
    <h1>Form Gallery</h1>
    <p>Explore Zignal form field types.</p>

    <div class="grid-2">
      <!-- Text Fields -->
      <div class="card">
        <div class="card-header">
          <span class="icon">📝</span>
          <h2>Text Fields</h2>
        </div>

        <form [formGroup]="textForm">
          @for (field of textSchema.getFields(); track field.name) {
            <div class="field-row">
              <zg-auto-field [field]="field" [formControlName]="field.name" />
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

        <form [formGroup]="selectForm">
          @for (field of selectSchema.getFields(); track field.name) {
            <div class="field-row">
              <zg-auto-field [field]="field" [formControlName]="field.name" />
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

        <form [formGroup]="numberForm">
          @for (field of numberSchema.getFields(); track field.name) {
            <div class="field-row">
              <zg-auto-field [field]="field" [formControlName]="field.name" />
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

        <form [formGroup]="dateForm">
          @for (field of dateSchema.getFields(); track field.name) {
            <div class="field-row">
              <zg-auto-field [field]="field" [formControlName]="field.name" />
            </div>
          }
        </form>
      </div>
    </div>
  `,
  styles: [`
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
  // Text fields schema
  textSchema = createFormSchema([
    new StringField('name', 'Name', { placeholder: 'Enter your name' }),
    new StringField('email', 'Email', { placeholder: 'your@email.com', email: true }),
    new StringField('password', 'Password', { placeholder: '••••••••' }),
  ]);

  textForm = createFormGroup(this.textSchema);

  // Selection fields schema
  selectSchema = createFormSchema([
    new SelectField('country', 'Country', {
      options: [
        { value: 'tr', label: 'Turkey' },
        { value: 'us', label: 'USA' },
        { value: 'uk', label: 'UK' },
      ]
    }),
    new BooleanField('agree', 'I agree to terms', {}),
  ]);

  selectForm = createFormGroup(this.selectSchema);

  // Number fields schema
  numberSchema = createFormSchema([
    new NumberField('age', 'Age', { min: 0, max: 120 }),
    new NumberField('quantity', 'Quantity', { min: 1, max: 100 }),
  ]);

  numberForm = createFormGroup(this.numberSchema);

  // Date fields schema
  dateSchema = createFormSchema([
    new DateField('birthDate', 'Birth Date', {}),
    new DateField('startDate', 'Start Date', {}),
  ]);

  dateForm = createFormGroup(this.dateSchema);

  textCode = `new StringField('email', 'Email', {
  email: true,
  required: true
})`;

  selectCode = `new SelectField('country', 'Country', {
  options: [
    { value: 'tr', label: 'Turkey' },
    { value: 'us', label: 'USA' }
  ]
})`;
}
