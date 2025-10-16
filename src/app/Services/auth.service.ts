import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { BehaviorSubject, Observable } from 'rxjs';

import { tap } from 'rxjs/operators';

import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';


interface AuthResponse {

  token: string;

}

@Injectable({

  providedIn: 'root'

})

export class AuthService {

  private tokenKey = 'auth_token';

  private tokenSubject = new BehaviorSubject<string | null>(null);

  public token$ = this.tokenSubject.asObservable();

  private baseUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient, private router: Router) {}

  // ---------- USER AUTH ----------

  register(payload: {

    fullName: string;

    email: string;

    password: string;

    phoneNumber?: string;

  }): Observable<any> {

    return this.http.post(`${this.baseUrl}/register`, payload);

  }

  login(credentials: { email: string; password: string }): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, credentials).pipe(

      tap(res => {

        if (res && res.token) {

          this.setToken(res.token);

        }

      })

    );

  }

  // ---------- ADMIN AUTH ----------

  adminLogin(credentials: { email: string; password: string }): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(`${this.baseUrl}/admin-login`, credentials).pipe(

      tap(res => {

        if (res && res.token) {

          this.setToken(res.token);

        }

      })

    );

  }

  // ---------- TOKEN MANAGEMENT ----------

  public setToken(token: string) {

    localStorage.setItem(this.tokenKey, token);

    this.tokenSubject.next(token);

  }

  getToken(): string | null {

    return localStorage.getItem(this.tokenKey);

  }

  logout() {

    localStorage.removeItem(this.tokenKey);

    this.tokenSubject.next(null);

    this.router.navigate(['/login']);

  }

  adminLogout() {

    localStorage.removeItem(this.tokenKey);

    this.tokenSubject.next(null);

    this.router.navigate(['/admin-login']);

  }

  autoLogin() {

    const token = this.getToken();

    if (token && !this.isTokenExpired(token)) {

      this.tokenSubject.next(token);

    } else {

      this.logout();

    }

  }

  isLoggedIn(): boolean {

    const token = this.getToken();

    return !!token && !this.isTokenExpired(token);

  }

  // ---------- ROLE HELPERS ----------

  isAdmin(): boolean {

    const token = this.getToken();

    if (!token) return false;

    const decoded = this.decodePayload(token);

    return decoded?.role === 'Admin';

  }

  hasRole(role: string): boolean {

    const token = this.getToken();

    if (!token) return false;

    const decoded = this.decodePayload(token);

    return decoded?.role === role;

  }

  // ---------- JWT HELPERS ----------

  private decodePayload(token: string): any | null {

    try {

      const payload = token.split('.')[1];

      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');

      const padLen = (4 - (base64.length % 4)) % 4;

      const padded = base64 + '='.repeat(padLen);

      const json = decodeURIComponent(atob(padded).split('').map(c => {

        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);

      }).join(''));

      return JSON.parse(json);

    } catch {

      return null;

    }

  }

  private getTokenExpiry(token: string): number | null {

    const decoded = this.decodePayload(token);

    if (!decoded) return null;

    return decoded.exp ?? null;

  }

  private isTokenExpired(token: string): boolean {

    const exp = this.getTokenExpiry(token);

    if (!exp) return false;

    return Date.now() > exp * 1000;

  }

}
 