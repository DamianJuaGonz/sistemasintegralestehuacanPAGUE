import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cliente, ClienteAuth } from '../../services/cliente-auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  imports: [RouterLink, DatePipe],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {
  private auth   = inject(ClienteAuth);
  private router = inject(Router);

  cliente = signal<Cliente | null>(null);
  error   = signal(''); 

  constructor() {
    // Pinta rápido con lo que hay en localStorage
    this.cliente.set(this.auth.getUser());
    alert(""+localStorage.getItem('cli_token')+" : "+this.auth.getUser());
    // Refresca desde el servidor (si falla, dejamos el local)
    this.auth.perfil().subscribe({
      next:  (r) => { this.cliente.set(r.cliente); localStorage.setItem('cli_user', JSON.stringify(r.cliente)); },
      error: (e) => this.error.set('No se pudo refrescar del servidor: ' + (e?.error?.error ?? '')),
    });
  }

  salir(): void {
    this.auth.logout();
    this.router.navigate(['/cliente/login']);
  }
}
