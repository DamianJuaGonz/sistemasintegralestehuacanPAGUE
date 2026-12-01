 
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.prod';
import { Usuario,UsuarioCreate, UsuarioUpdate } from '../models/usuario.model';


@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private http = inject(HttpClient);

//private baseUrl = `http://localhost/server/usuarios/`; //
  private baseUrl = `${environment.baseUrl}/usuarios`;

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.baseUrl}/getAll.php`);
  }

  getUsuario(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.baseUrl}/get.php?idUsuario=${id}`);
  }

  addUsuario(usuario: UsuarioCreate): Observable<{ resultado: boolean; id: string }> {
    return this.http.post<{ resultado: boolean; id: string }>(
      `${this.baseUrl}/post.php`,
      usuario
    );
  }

  updateUsuario(usuario: UsuarioUpdate): Observable<{ resultado: boolean }> {
    return this.http.put<{ resultado: boolean }>(
      `${this.baseUrl}/put.php`,
      usuario
    );
  }

  deleteUsuario(id: number): Observable<{ resultado: boolean }> {
    return this.http.delete<{ resultado: boolean }>(
      `${this.baseUrl}/delete.php?idUsuario=${id}`
    );
  }

  login(email: string, password: string): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.baseUrl}/login.php`, { email, password });
  }
}
