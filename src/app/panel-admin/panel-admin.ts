import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  //standalone: true,
  selector: 'app-panel-admin',
  imports: [],
  templateUrl: './panel-admin.html',
  styleUrl: './panel-admin.css',
})
export class PanelAdmin {
  private auth2   = inject(Auth);
  private router = inject(Router);

  nombre  = JSON.parse(localStorage.getItem('user') ?? '{}').nombre ?? '';
  mensaje = signal('Consultando...');

  constructor() {
    this.auth2.perfil().subscribe({
      next: (r) => this.mensaje.set(JSON.stringify(r)),
      error: (e) => this.mensaje.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  salir(): void {
    this.auth2.logout();
    this.router.navigate(['/login']);
  }
}
