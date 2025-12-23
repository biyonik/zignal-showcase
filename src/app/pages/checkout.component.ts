import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { z } from 'zod';

import {
  StringField,
  SelectField,
  BooleanField,
  MaterialUIAdapter,
  ZgFormDirective,
  ZgAutoFieldComponent,
  createFormGroup
} from '@biyonik/zignal';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ZgFormDirective, ZgAutoFieldComponent],
  template: `
    <h1>Checkout</h1>
    <p>Multi-step checkout flow with conditional billing and payment fields.</p>

    <div class="layout">
      <div class="steps">
        <!-- Step Indicator -->
        <div class="step-indicator">
          @for (s of stepLabels; track $index) {
            <div class="step" [class.active]="step() >= $index" [class.done]="step() > $index">
              <div class="num">{{ $index + 1 }}</div>
              <div class="label">{{ s }}</div>
            </div>
          }
        </div>

        <!-- Step 1: Shipping -->
        @if (step() === 0) {
          <div class="card">
            <div class="card-header">
              <span class="icon">📦</span>
              <h2>Shipping Address</h2>
            </div>
            <form [formGroup]="shippingForm" zgForm (ngSubmit)="next()">
              @for (field of shippingFields; track field.key) {
                <div class="field-row">
                  <zg-auto-field [field]="field" [adapter]="adapter" />
                </div>
              }
              <button type="submit" class="btn btn-primary">Continue to Billing</button>
            </form>
          </div>
        }

        <!-- Step 2: Billing -->
        @if (step() === 1) {
          <div class="card">
            <div class="card-header">
              <span class="icon">🧾</span>
              <h2>Billing Address</h2>
            </div>
            <form [formGroup]="billingForm" zgForm (ngSubmit)="next()">
              @for (field of billingFields; track field.key) {
                @if (!shouldHideBilling(field)) {
                  <div class="field-row">
                    <zg-auto-field [field]="field" [adapter]="adapter" />
                  </div>
                }
              }
              <div class="actions">
                <button type="button" class="btn btn-secondary" (click)="back()">Back</button>
                <button type="submit" class="btn btn-primary">Continue to Payment</button>
              </div>
            </form>
          </div>
        }

        <!-- Step 3: Payment -->
        @if (step() === 2) {
          <div class="card">
            <div class="card-header">
              <span class="icon">💳</span>
              <h2>Payment</h2>
            </div>
            <form [formGroup]="paymentForm" zgForm (ngSubmit)="complete()">
              @for (field of paymentFields; track field.key) {
                @if (!shouldHidePayment(field)) {
                  <div class="field-row">
                    <zg-auto-field [field]="field" [adapter]="adapter" />
                  </div>
                }
              }
              <div class="actions">
                <button type="button" class="btn btn-secondary" (click)="back()">Back</button>
                <button type="submit" class="btn btn-primary">Place Order</button>
              </div>
            </form>
          </div>
        }

        <!-- Complete -->
        @if (step() === 3) {
          <div class="card success">
            <div class="success-icon">✅</div>
            <h2>Order Complete!</h2>
            <p>Order #: {{ orderNumber }}</p>
            <button class="btn btn-primary" (click)="reset()">New Order</button>
          </div>
        }
      </div>

      <!-- Order Summary -->
      <div class="summary card">
        <h3>Order Summary</h3>
        <div class="items">
          @for (item of cartItems; track item.name) {
            <div class="item">
              <span>{{ item.name }} x{{ item.qty }}</span>
              <span>\${{ item.price * item.qty }}</span>
            </div>
          }
        </div>
        <hr>
        <div class="total">
          <span>Total</span>
          <span>\${{ total }}</span>
        </div>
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

    .step-indicator {
      display: flex;
      justify-content: space-between;
      margin-bottom: 2rem;
      padding: 1rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);

      .step {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1;

        .num {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        &.active .num { background: #667eea; color: white; }
        &.done .num { background: #48bb78; color: white; }

        .label { font-size: 0.8rem; color: #718096; }
        &.active .label { color: #2d3748; font-weight: 500; }
      }
    }

    .field-row { margin-bottom: 1rem; }

    .actions {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
      button { flex: 1; }
    }

    .btn-secondary {
      background: #e2e8f0;
      color: #4a5568;
      &:hover { background: #cbd5e0; }
    }

    .success {
      text-align: center;
      padding: 3rem;

      .success-icon { font-size: 4rem; margin-bottom: 1rem; }
      h2 { color: #48bb78; margin: 0 0 0.5rem 0; }
      p { color: #718096; margin-bottom: 1rem; }
    }

    .summary {
      position: sticky;
      top: 2rem;

      h3 { margin: 0 0 1rem 0; }

      .item {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        font-size: 0.9rem;
        color: #4a5568;
      }

      hr { border: none; border-top: 1px solid #e2e8f0; margin: 1rem 0; }

      .total {
        display: flex;
        justify-content: space-between;
        font-weight: 600;
        font-size: 1.1rem;
      }
    }

    @media (max-width: 768px) {
      .layout { grid-template-columns: 1fr; }
      .summary { position: static; order: -1; }
    }
  `]
})
export class CheckoutComponent {
  adapter = new MaterialUIAdapter();
  step = signal(0);
  stepLabels = ['Shipping', 'Billing', 'Payment'];

  cartItems = [
    { name: 'Angular T-Shirt', qty: 2, price: 29.99 },
    { name: 'TypeScript Hoodie', qty: 1, price: 59.99 },
  ];

  get total() {
    return this.cartItems.reduce((sum, i) => sum + i.price * i.qty, 0).toFixed(2);
  }

  orderNumber = '';

  // Shipping fields
  shippingFields = [
    new StringField({ key: 'name', label: 'Full Name', validators: z.string().min(2) }),
    new StringField({ key: 'address', label: 'Address', validators: z.string().min(5) }),
    new StringField({ key: 'city', label: 'City' }),
    new SelectField({
      key: 'state',
      label: 'State',
      options: [
        { value: 'CA', label: 'California' },
        { value: 'NY', label: 'New York' },
        { value: 'TX', label: 'Texas' },
      ]
    }),
    new StringField({ key: 'zip', label: 'ZIP Code' }),
  ];

  shippingForm = createFormGroup(this.shippingFields);

  // Billing fields
  billingFields = [
    new BooleanField({ key: 'sameAsShipping', label: 'Same as shipping', defaultValue: true }),
    new StringField({ key: 'billingName', label: 'Full Name' }),
    new StringField({ key: 'billingAddress', label: 'Address' }),
    new StringField({ key: 'billingCity', label: 'City' }),
  ];

  billingForm = createFormGroup(this.billingFields);

  // Payment fields
  paymentFields = [
    new SelectField({
      key: 'method',
      label: 'Payment Method',
      options: [
        { value: 'card', label: 'Credit Card' },
        { value: 'paypal', label: 'PayPal' },
      ]
    }),
    new StringField({ key: 'cardNumber', label: 'Card Number', placeholder: '4242 4242 4242 4242' }),
    new StringField({ key: 'expiry', label: 'Expiry', placeholder: 'MM/YY' }),
    new StringField({ key: 'cvv', label: 'CVV', fieldType: 'password' }),
  ];

  paymentForm = createFormGroup(this.paymentFields);

  shouldHideBilling(field: any): boolean {
    if (field.key !== 'sameAsShipping') {
      return this.billingForm.get('sameAsShipping')?.value === true;
    }
    return false;
  }

  shouldHidePayment(field: any): boolean {
    if (['cardNumber', 'expiry', 'cvv'].includes(field.key)) {
      return this.paymentForm.get('method')?.value !== 'card';
    }
    return false;
  }

  next() { this.step.update(s => s + 1); }
  back() { this.step.update(s => s - 1); }

  complete() {
    this.orderNumber = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    this.step.set(3);
  }

  reset() {
    this.step.set(0);
    this.shippingForm.reset();
    this.billingForm.reset();
    this.paymentForm.reset();
  }
}
