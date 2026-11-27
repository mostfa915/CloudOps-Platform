import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { User } from '../../core/auth.models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <aside class="sidebar">
        <div class="sidebar-brand"><div class="brand-mark small">C</div><span>CloudOps</span></div>
        <div class="nav-label">WORKSPACE</div>
        <a routerLink="/dashboard" routerLinkActive="active"><span>▦</span> Overview</a>
        <a routerLink="/profile" routerLinkActive="active"><span>◉</span> My profile</a>
        <div class="sidebar-bottom">
          <div class="sidebar-user">
            <div class="avatar">{{ user()?.username?.charAt(0)?.toUpperCase() || 'U' }}</div>
            <div><strong>{{ user()?.username }}</strong><small>CloudOps member</small></div>
          </div>
          <button class="logout-btn" (click)="logout()">↪ Sign out</button>
        </div>
      </aside>

      <main class="main-content">
        <header class="topbar">
          <div><span class="eyebrow">WORKSPACE / ACCOUNT</span><h1>My profile</h1></div>
          <a class="back-link" routerLink="/dashboard">← Dashboard</a>
        </header>

        <article class="profile-card">
          <div class="profile-banner"></div>
          <div class="profile-body">
            <div class="profile-avatar">{{ user()?.username?.charAt(0)?.toUpperCase() || 'U' }}</div>
            <h2>{{ user()?.username || 'Loading...' }}</h2>
            <p class="muted">CloudOps Platform user</p>

            @if (loading()) {
              <p class="muted">Loading account information...</p>
            } @else if (error()) {
              <div class="alert">{{ error() }}</div>
            } @else if (user()) {
              <div class="profile-details">
                <div><span>Username</span><strong>{{ user()?.username }}</strong></div>
                <div><span>Email address</span><strong>{{ user()?.email }}</strong></div>
                <div><span>User ID</span><strong>#{{ user()?.id }}</strong></div>
                <div><span>Account status</span><strong class="account-active">{{ user()?.is_active ? 'Active' : 'Inactive' }}</strong></div>
              </div>
            }
          </div>
        </article>
      </main>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  readonly user = signal<User | null>(this.auth.currentUser());
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.auth.getMe().subscribe({
      next: profile => {
        this.user.set(profile);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Unable to load your profile. Please sign in again.');
      }
    });
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
