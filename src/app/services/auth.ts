import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
interface LoginResponse {
  success: boolean;
  token: string;
  user: { id: number; nombre: string; gmail: string };
}

@Injectable({
  providedIn: 'root',
})
export class Auth  {
  private http = inject(HttpClient);
  private API  = 'http://localhost/server/';

  login(gmail: string, contrasena: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.API}/login.php`, { gmail, contrasena })
      .pipe(
        tap((res) => {
          if (res.success) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('user', JSON.stringify(res.user));
          }
        })
      );
  }

  perfil(): Observable<any> {
    const token = this.getToken() ?? '';
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get(`${this.API}/perfil.php`, { headers });
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

