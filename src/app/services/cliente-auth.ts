import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
export interface Cliente {
  id?: number;
  nombre: string;
  telefono?: string;
  empresa?: string;
  razon_social?: string;
  rfc?: string;
  cfdi?: string;
  cp_fiscal?: string;
  regimen_fiscal?: string;
  direccion_fiscal?: string;
  correo_facturacion?: string;
  correo_contacto: string;
  fecha_registro?: string;
  hora_registro?: string;
}

interface LoginResp { success: boolean; token: string; cliente: Cliente; }
@Injectable({
  providedIn: 'root',
})
export class ClienteAuth 
 {
  private http = inject(HttpClient);
  private API  = 'http://localhost/server/Clientes';

  // -------- Sesión --------
  login(correo_contacto: string, contrasena: string): Observable<LoginResp> {
    return this.http.post<LoginResp>(`${this.API}/clientes_login.php`, { correo_contacto, contrasena })
      .pipe(tap(res => {
        if (res.success) {
          localStorage.setItem('cli_token', res.token);
          localStorage.setItem('cli_user', JSON.stringify(res.cliente));
        }
      }));
  }
/*
  logout(): void {
    localStorage.removeItem('cli_token');
    localStorage.removeItem('cli_user');
  }
*/
 
logout(): void {
  const token = this.getToken();
  if (token) {
    // Invalida token en BD (no bloqueamos la UI si falla)
    this.http.post(`${this.API}/clientes_logout.php`, {}, { headers: this.authHeaders() })
      .subscribe({ next: () => {}, error: () => {} });
  }
  localStorage.removeItem('cli_token');
  localStorage.removeItem('cli_user');
}



  getToken(): string | null  { return localStorage.getItem('cli_token'); }
  isLoggedIn(): boolean      { return !!this.getToken(); }
  getUser(): Cliente | null  {
    const raw = localStorage.getItem('cli_user');
    return raw ? JSON.parse(raw) as Cliente : null;
  }

  // -------- Registro --------
  registrar(data: Cliente & { contrasena: string }): Observable<any> {
    return this.http.post(`${this.API}/clientes_registro.php`, data);
  }

  // -------- Perfil logueado --------
  private authHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.getToken() ?? ''}` });
  }

  perfil(): Observable<{ success: boolean; cliente: Cliente }> {
    return this.http.get<{ success: boolean; cliente: Cliente }>(
      `${this.API}/clientes_perfil.php`, { headers: this.authHeaders() }
    );
  }

  actualizar(data: Partial<Cliente>): Observable<any> {
    return this.http.put(`${this.API}/clientes_actualizar.php`, data, { headers: this.authHeaders() })
      .pipe(tap(() => {
        const actual = this.getUser();
        if (actual) localStorage.setItem('cli_user', JSON.stringify({ ...actual, ...data }));
      }));
  }

  cambiarPassword(actual: string, nueva: string, confirmacion: string): Observable<any> {
    return this.http.post(`${this.API}/clientes_cambiar_password.php`,
      { actual, nueva, confirmacion }, { headers: this.authHeaders() });
  }

  baja(contrasena: string): Observable<any> {
    return this.http.post(`${this.API}/clientes_baja.php`, { contrasena }, { headers: this.authHeaders() })
      .pipe(tap(() => this.logout()));
  }

  // -------- Admin --------
  adminListar(): Observable<{ success: boolean; clientes: Cliente[] }> {
    const h = new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem('token') ?? ''}` });
    return this.http.get<{ success: boolean; clientes: Cliente[] }>(
      `${this.API}/clientes_admin.php?accion=listar`, { headers: h });
  }

  adminObtener(id: number): Observable<{ success: boolean; cliente: Cliente }> {
    const h = new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem('token') ?? ''}` });
    return this.http.get<{ success: boolean; cliente: Cliente }>(
      `${this.API}/clientes_admin.php?accion=obtener&id=${id}`, { headers: h });
  }

  adminEliminar(id: number): Observable<any> {
    const h = new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem('token') ?? ''}` });
    return this.http.get(`${this.API}/clientes_admin.php?accion=eliminar&id=${id}`, { headers: h });
  }
}