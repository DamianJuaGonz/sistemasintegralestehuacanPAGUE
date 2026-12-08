import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
export interface AdminUser {
  id: number;
  nombre: string;
  gmail: string;
}

interface LoginResponse {
  success: boolean;
  token: string;
  expira: string;
  user: AdminUser;
}

@Injectable({
  providedIn: 'root',
})
export class Auth  {
  private http = inject(HttpClient);
  private API  = 'https://parapruebas.shop/api.php';
  private tokenSig = signal<string | null>(localStorage.getItem('token'));

  getToken(): string | null {
    return this.tokenSig();
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.getToken() ?? ''}` });
  }

  login(gmail: string, contrasena: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.API}?zona=admin&accion=login`, { gmail, contrasena })
      .pipe(
        tap((res) => {
          if (res.success) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('expira', res.expira);
            localStorage.setItem('user', JSON.stringify(res.user));
            this.tokenSig.set(res.token);
          }
        })
      );
  }

  perfil(): Observable<any> {
    return this.http.get(`${this.API}?zona=admin&accion=perfil`, { headers: this.headers() });
  }

  logout(): void {
    const token = this.getToken();
    if (token) {
      this.http
        .post(`${this.API}?zona=admin&accion=logout`, {}, { headers: this.headers() })
        .subscribe({ next: () => {}, error: () => {} });
    }
    localStorage.removeItem('token');
    localStorage.removeItem('expira');
    localStorage.removeItem('user');
    this.tokenSig.set(null);
  }
}