import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  //standalone: true,
  selector: 'app-panel-admin',
  imports: [RouterLink],
  templateUrl: './panel-admin.html',
  styleUrl: './panel-admin.css',
})
export class PanelAdmin {
  private auth   = inject(Auth);
  private router = inject(Router);

  nombre  = (JSON.parse(localStorage.getItem('user') ?? '{}')).nombre ?? '';
  mensaje = signal('Consultando...');

  constructor() {
    this.auth.perfil().subscribe({
      next: (r) => this.mensaje.set(JSON.stringify(r, null, 2)),
      error: (e) => this.mensaje.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  salir(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}