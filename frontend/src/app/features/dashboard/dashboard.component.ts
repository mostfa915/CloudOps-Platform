import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <aside class="sidebar">
        <div class="sidebar-brand">
          <div class="brand-mark small">C</div>
          <span>CloudOps</span>
        </div>

        <div class="nav-label">WORKSPACE</div>
        <a routerLink="/dashboard" routerLinkActive="active">
          <span>▦</span> Overview
        </a>
        <a routerLink="/profile" routerLinkActive="active">
          <span>◉</span> My profile
        </a>

        <div class="sidebar-bottom">
          <div class="sidebar-user">
            <div class="avatar">{{ auth.currentUser()?.username?.charAt(0)?.toUpperCase() || 'U' }}</div>
            <div>
              <strong>{{ auth.currentUser()?.username || 'User' }}</strong>
              <small>CloudOps member</small>
            </div>
          </div>
          <button class="logout-btn" (click)="logout()">↪ Sign out</button>
        </div>
      </aside>

      <main class="main-content">
        <header class="topbar">
          <div>
            <span class="eyebrow">WORKSPACE / OVERVIEW</span>
            <h1>Dashboard</h1>
          </div>
          <div class="topbar-right">
            <span class="status-dot"></span>
            <span>Local environment</span>
          </div>
        </header>

        <section class="welcome-card">
          <div>
            <span class="eyebrow">CLOUDOPS CONTROL CENTER</span>
            <h2>Welcome back, {{ auth.currentUser()?.username }}.</h2>
            <p>Your CloudOps workspace is ready. Monitor your platform from one place.</p>
          </div>
          <div class="welcome-icon">⌘</div>
        </section>

        <div class="section-heading">
          <div>
            <h2>Platform overview</h2>
            <p class="muted">Your environment at a glance</p>
          </div>
        </div>

        <section class="metric-grid">
          <article class="metric-card">
            <div class="metric-top"><span>Backend API</span><span class="metric-icon">⌘</span></div>
            <div class="metric-value">{{ backendStatus() }}</div>
            <div class="metric-note"><span class="status-dot"></span> Health endpoint</div>
          </article>

          <article class="metric-card">
            <div class="metric-top"><span>Authentication</span><span class="metric-icon">◈</span></div>
            <div class="metric-value">JWT</div>
            <div class="metric-note">Token-based security</div>
          </article>

          <article class="metric-card">
            <div class="metric-top"><span>Database</span><span class="metric-icon">▤</span></div>
            <div class="metric-value">PostgreSQL</div>
            <div class="metric-note">Local database service</div>
          </article>

          <article class="metric-card">
            <div class="metric-top"><span>Frontend</span><span class="metric-icon">◇</span></div>
            <div class="metric-value">Angular 22</div>
            <div class="metric-note">Application interface</div>
          </article>
        </section>

        <section class="content-grid">
          <article class="panel">
            <div class="panel-heading">
              <h2>Platform services</h2>
              <span class="tag">Development</span>
            </div>
            <div class="service-row">
              <div class="service-symbol">A</div>
              <div class="service-info"><strong>FastAPI Backend</strong><small>REST API · Port 8000</small></div>
              <span class="service-state"><i></i>{{ backendStatus() }}</span>
            </div>
            <div class="service-row">
              <div class="service-symbol">D</div>
              <div class="service-info"><strong>PostgreSQL</strong><small>Relational database</small></div>
              <span class="service-state"><i></i>Configured</span>
            </div>
            <div class="service-row">
              <div class="service-symbol">N</div>
              <div class="service-info"><strong>Angular Frontend</strong><small>Web application · Port 4200</small></div>
              <span class="service-state"><i></i>Running</span>
            </div>
          </article>

          <article class="panel">
            <div class="panel-heading"><h2>Development roadmap</h2></div>
            <div class="roadmap-item"><span class="roadmap-check">✓</span><div><strong>Backend API</strong><small>Authentication and database</small></div><span class="tag">Done</span></div>
            <div class="roadmap-item"><span class="roadmap-check">✓</span><div><strong>Angular interface</strong><small>Authentication and dashboard</small></div><span class="tag">Done</span></div>
            <div class="roadmap-item"><span class="roadmap-pending"></span><div><strong>Docker & CI/CD</strong><small>Containerization and automation</small></div><span class="muted">Next</span></div>
            <div class="roadmap-item"><span class="roadmap-pending"></span><div><strong>Kubernetes</strong><small>Local orchestration</small></div><span class="muted">Planned</span></div>
          </article>
        </section>

        <footer class="page-footer">CloudOps Platform · Local development environment</footer>
      </main>
    </div>
  `
})
export class DashboardComponent {
  readonly auth = inject(AuthService);
  private http = inject(HttpClient);
  private router = inject(Router);

  readonly backendStatus = signal('Checking...');

  constructor() {
    this.http.get<{status: string}>('/health').subscribe({
      next: response => this.backendStatus.set(
        response.status === 'healthy' ? 'Healthy' : response.status
      ),
      error: () => this.backendStatus.set('Unavailable')
    });
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
