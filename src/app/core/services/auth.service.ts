import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, UserCredential } from '../../models/user.model';

@Injectable({ providedIn: 'root' })  //singleton
export class AuthService {
  private baseUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient, private router: Router) {}

  // ── Registration ──────────────────────────────────────────────────────

  register(user: UserCredential): Observable<string> {
    return this.http.post(`${this.baseUrl}/register`, user, { responseType: 'text' });
  }

  registerAdmin(user: UserCredential): Observable<string> {
    return this.http.post(`${this.baseUrl}/register/admin`, user, { responseType: 'text' });
  }

  // ── Login / Token ─────────────────────────────────────────────────────

  login(credentials: LoginRequest): Observable<string> {
    return this.http.post(`${this.baseUrl}/token`, credentials, { responseType: 'text' }).pipe(
      tap(token => {
        localStorage.setItem('jwt_token', token);
        const payload = this.decodeToken(token);
        localStorage.setItem('username', payload?.sub ?? credentials.name);
        localStorage.setItem('role', payload?.role ?? '');
      })
    );
  }

  logout(): void {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }

  // ── Token helpers ─────────────────────────────────────────────────────

  getToken(): string | null {
    return localStorage.getItem('jwt_token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getUsername(): string {
    return localStorage.getItem('username') ?? '';
  }

  getRole(): string {
    return localStorage.getItem('role') ?? '';
  }

  // getEmail(): string {
  //   return localStorage.getItem('email') ?? '';
  // }

  isAdmin(): boolean {
    return this.getRole() === 'ROLE_ADMIN';
  }

  private decodeToken(token: string): any {
    try {
      const payload = token.split('.')[1];
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  // ── User management (admin only) ──────────────────────────────────────

    updateUserStatus(
    id: number,
    active: boolean
  ): Observable<string> {

    const params = new HttpParams()
      .set('active', active);

    return this.http.patch(
      `${this.baseUrl}/users/${id}/status`,
      null,
      {
        params,
        responseType: 'text'
      }
    );
  }

  getAllUsers() {
  return this.http.get<any[]>(`${this.baseUrl}/users`);
}

makeAdmin(id: number) {
  return this.http.put(`${this.baseUrl}/auth/make-admin/${id}`, {});
}
}
