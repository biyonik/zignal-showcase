import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import {
  createFormSchema,
  StringField,
  NumberField,
  SelectField,
  BooleanField,
  ZgFormDirective,
  ZgAutoFieldComponent,
  createFormGroup
} from '@biyonik/zignal';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ZgFormDirective, ZgAutoFieldComponent],
  template: `
    <h1>Checkout Flow</h1>
    <p>Multi-step checkout with different field types.</p>

    <div class="checkout-container">
      <!-- Progress Steps -->
      <div class="progress-bar">
        @for (s of steps; track s.id; let i = $index) {
          <div class="step" [class.active]="currentStep() >= i" [class.current]="currentStep() === i">
            <div class="step-number">{{ i + 1 }}</div>
            <div class="step-label">{{ s.label }}</div>
          </div>
        }
      </div>

      <div class="step-content">
        <!-- Step 1: Shipping -->
        @if (currentStep() === 0) {
          <div class="card">
            <div class="card-header">
              <span class="icon">📦</span>
              <h2>Shipping Information</h2>
            </div>

            <form [formGroup]="shippingForm">
              @for (field of shippingSchema.getFields(); track field.name) {
                <div class="field-row">
                  <zg-auto-field [field]="field" [formControlName]="field.name" />
                </div>
              }
            </form>

            <button class="btn btn-primary" (click)="nextStep()" [disabled]="!shippingForm.valid">
              Continue to Payment
            </button>
          </div>
        }

        <!-- Step 2: Payment -->
        @if (currentStep() === 1) {
          <div class="card">
            <div class="card-header">
              <span class="icon">💳</span>
              <h2>Payment Details</h2>
            </div>

            <form [formGroup]="paymentForm">
              @for (field of paymentSchema.getFields(); track field.name) {
                <div class="field-row">
                  <zg-auto-field [field]="field" [formControlName]="field.name" />
                </div>
              }
            </form>

            <div class="btn-group">
              <button class="btn btn-secondary" (click)="prevStep()">Back</button>
              <button class="btn btn-primary" (click)="nextStep()" [disabled]="!paymentForm.valid">
                Review Order
              </button>
            </div>
          </div>
        }

        <!-- Step 3: Review -->
        @if (currentStep() === 2) {
          <div class="card">
            <div class="card-header">
              <span class="icon">✅</span>
              <h2>Review Order</h2>
            </div>

            <div class="review-section">
              <h3>Shipping</h3>
              <p>{{ shippingForm.get('fullName')?.value }}</p>
              <p>{{ shippingForm.get('address')?.value }}, {{ shippingForm.get('city')?.value }}</p>
              <p>{{ shippingForm.get('country')?.value }}</p>
            </div>

            <div class="review-section">
              <h3>Payment</h3>
              <p>Card ending in •••• {{ (paymentForm.get('cardNumber')?.value || '').slice(-4) }}</p>
            </div>

            <div class="btn-group">
              <button class="btn btn-secondary" (click)="prevStep()">Back</button>
              <button class="btn btn-success" (click)="placeOrder()">Place Order</button>
            </div>
          </div>
        }

        <!-- Order Complete -->
        @if (currentStep() === 3) {
          <div class="card success-card">
            <div class="success-icon">🎉</div>
            <h2>Order Placed!</h2>
            <p>Thank you for your order. Your order number is #{{ orderNumber() }}</p>
            <button class="btn btn-primary" (click)="reset()">New Order</button>
          </div>
        }
      </div>

      <!-- Order Summary Sidebar -->
      <div class="sidebar">
        <div class="card">
          <h3>Order Summary</h3>
          <div class="summary-item">
            <span>Subtotal</span>
            <span>$99.00</span>
          </div>
          <div class="summary-item">
            <span>Shipping</span>
            <span>$5.00</span>
          </div>
          <div class="summary-item total">
            <span>Total</span>
            <span>$104.00</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-container {
      display: grid;
      grid-template-columns: 1fr 300px;
      grid-template-rows: auto 1fr;
      gap: 2rem;
    }

    .progress-bar {
      grid-column: 1 / -1;
      display: flex;
      justify-content: center;
      gap: 3rem;
      padding: 1.5rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }

    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      opacity: 0.4;

      &.active { opacity: 1; }
      &.current .step-number { background: #667eea; color: white; }

      .step-number {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 600;
      }

      .step-label { font-size: 0.875rem; color: #4a5568; }
    }

    .step-content .card { padding: 2rem; }
    .field-row { margin-bottom: 1.25rem; }

    .btn-group {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;

      .btn { flex: 1; }
    }

    .sidebar .card {
      h3 { margin: 0 0 1rem 0; font-size: 1rem; }

      .summary-item {
        display: flex;
        justify-content: space-between;
        padding: 0.75rem 0;
        border-bottom: 1px solid #e2e8f0;
        color: #718096;

        &.total {
          border: none;
          font-weight: 600;
          color: #1a202c;
          font-size: 1.125rem;
        }
      }
    }

    .review-section {
      padding: 1rem;
      background: #f7fafc;
      border-radius: 8px;
      margin-bottom: 1rem;

      h3 { margin: 0 0 0.5rem 0; font-size: 0.875rem; color: #667eea; }
      p { margin: 0.25rem 0; color: #4a5568; }
    }

    .success-card {
      text-align: center;
      padding: 3rem !important;

      .success-icon { font-size: 4rem; margin-bottom: 1rem; }
      h2 { color: #48bb78; margin-bottom: 0.5rem; }
      p { color: #718096; margin-bottom: 2rem; }
    }

    .btn-success { background: #48bb78; }
    .btn-success:hover { background: #38a169; }

    @media (max-width: 768px) {
      .checkout-container { grid-template-columns: 1fr; }
      .progress-bar { gap: 1rem; overflow-x: auto; }
    }
  `]
})
export class CheckoutComponent {
  currentStep = signal(0);
  orderNumber = signal('');

  steps = [
    { id: 'shipping', label: 'Shipping' },
    { id: 'payment', label: 'Payment' },
    { id: 'review', label: 'Review' }
  ];

  // Shipping schema
  shippingSchema = createFormSchema([
    new StringField('fullName', 'Full Name', { required: true, minLength: 2 }),
    new StringField('email', 'Email', { required: true, email: true }),
    new StringField('phone', 'Phone', { required: true }),
    new StringField('address', 'Address', { required: true }),
    new StringField('city', 'City', { required: true }),
    new StringField('postalCode', 'Postal Code', { required: true }),
    new SelectField('country', 'Country', {
      required: true,
      options: [
        { value: 'TR', label: 'Turkey' },
        { value: 'US', label: 'United States' },
        { value: 'UK', label: 'United Kingdom' },
        { value: 'DE', label: 'Germany' }
      ]
    })
  ]);

  shippingForm = createFormGroup(this.shippingSchema);

  // Payment schema
  paymentSchema = createFormSchema([
    new StringField('cardNumber', 'Card Number', { required: true, minLength: 16, maxLength: 16 }),
    new StringField('cardName', 'Name on Card', { required: true }),
    new StringField('expiry', 'Expiry (MM/YY)', { required: true }),
    new StringField('cvv', 'CVV', { required: true, minLength: 3, maxLength: 4 }),
    new BooleanField('saveCard', 'Save card for future purchases', {})
  ]);

  paymentForm = createFormGroup(this.paymentSchema);

  nextStep() {
    if (this.currentStep() < 2) {
      this.currentStep.update(s => s + 1);
    }
  }

  prevStep() {
    if (this.currentStep() > 0) {
      this.currentStep.update(s => s - 1);
    }
  }

  placeOrder() {
    this.orderNumber.set(Math.random().toString(36).substring(2, 10).toUpperCase());
    this.currentStep.set(3);
  }

  reset() {
    this.currentStep.set(0);
    this.shippingForm.reset();
    this.paymentForm.reset();
    this.orderNumber.set('');
  }
}
