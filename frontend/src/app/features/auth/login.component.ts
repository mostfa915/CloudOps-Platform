import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <main class="auth-page">
      <section class="auth-brand">
        <div class="brand-mark">C</div>
        <h1>CloudOps<span> Platform</span></h1>
        <p>Manage. Automate. Monitor.</p>
        <div class="brand-decoration">
          <div class="decoration-circle"></div>
          <div class="decoration-circle second"></div>
        </div>
      </section>

      <section class="auth-panel">
        <div class="auth-card">
          <div class="eyebrow">WELCOME BACK</div>
          <h2>Sign in to your account</h2>
          <p class="muted">Access your CloudOps workspace.</p>

          @if (error) {
            <div class="alert">{{ error }}</div>
          }

          <form [formGroup]="form" (ngSubmit)="submit()">
            <label>Email address</label>
            <input type="email" formControlName="email"
              placeholder="you@example.com" autocomplete="email">

            @if (form.controls.email.touched && form.controls.email.invalid) {
              <small class="field-error">Enter a valid email address.</small>
            }

            <label>Password</label>
            <input type="password" formControlName="password"
              placeholder="Your password" autocomplete="current-password">

            @if (form.controls.password.touched && form.controls.password.invalid) {
              <small class="field-error">Password is required (8 characters minimum).</small>
            }

            <button class="primary-btn" type="submit" [disabled]="loading">
              {{ loading ? 'Signing in...' : 'Sign in' }}
              <span>→</span>
            </button>
          </form>

          <p class="auth-footer">
            Don't have an account?
            <a routerLink="/register">Create account</a>
          </p>
        </div>
      </section>
    </main>
  `
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;
  error = '';

  form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)]
    })
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading = false;
        void this.router.navigate(['/dashboard']);
      },
      error: err => {
        this.loading = false;
        this.error = err.error?.detail || 'Unable to sign in. Check your credentials.';
      }
    });
  }
}
