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
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <main class="auth-page">
      <section class="auth-brand">
        <div class="brand-mark">C</div>
        <h1>CloudOps<span> Platform</span></h1>
        <p>Your infrastructure. Under control.</p>
        <div class="brand-decoration">
          <div class="decoration-circle"></div>
          <div class="decoration-circle second"></div>
        </div>
      </section>

      <section class="auth-panel">
        <div class="auth-card">
          <div class="eyebrow">GET STARTED</div>
          <h2>Create your account</h2>
          <p class="muted">Join your CloudOps workspace.</p>

          @if (error) {
            <div class="alert">{{ error }}</div>
          }

          <form [formGroup]="form" (ngSubmit)="submit()">
            <label>Username</label>
            <input formControlName="username"
              placeholder="Your username" autocomplete="username">

            <label>Email address</label>
            <input type="email" formControlName="email"
              placeholder="you@example.com" autocomplete="email">

            <label>Password</label>
            <input type="password" formControlName="password"
              placeholder="At least 8 characters" autocomplete="new-password">

            <button class="primary-btn" type="submit" [disabled]="loading">
              {{ loading ? 'Creating account...' : 'Create account' }}
              <span>→</span>
            </button>
          </form>

          <p class="auth-footer">
            Already registered?
            <a routerLink="/login">Sign in</a>
          </p>
        </div>
      </section>
    </main>
  `
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;
  error = '';

  form = new FormGroup({
    username: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(50)]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8), Validators.maxLength(128)]
    })
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';

    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading = false;
        void this.router.navigate(['/login']);
      },
      error: err => {
        this.loading = false;
        this.error = err.error?.detail || 'Unable to create account.';
      }
    });
  }
}
