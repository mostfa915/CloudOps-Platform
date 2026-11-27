import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import {
  User,
  LoginPayload,
  RegisterPayload,
  TokenResponse
} from './auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'cloudops_token';
  private readonly userKey = 'cloudops_user';

  readonly currentUser = signal<User | null>(this.readUser());

  constructor(private http: HttpClient) {}

  private readUser(): User | null {
    try {
      const stored = localStorage.getItem(this.userKey);
      return stored ? JSON.parse(stored) as User : null;
    } catch {
      return null;
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  private saveUser(user: User): void {
    localStorage.setItem(this.userKey, JSON.stringify(user));
    this.currentUser.set(user);
  }

  login(payload: LoginPayload): Observable<TokenResponse> {
    return this.http.post<TokenResponse>(
      '/api/auth/login',
      payload
    ).pipe(
      tap(response => {
        localStorage.setItem(this.tokenKey, response.access_token);
        this.saveUser(response.user);
      })
    );
  }

  register(payload: RegisterPayload): Observable<User> {
    return this.http.post<User>(
      '/api/auth/register',
      payload
    );
  }

  getMe(): Observable<User> {
    return this.http.get<User>('/api/auth/me').pipe(
      tap(user => this.saveUser(user))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUser.set(null);
  }
}
