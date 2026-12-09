import { Component, inject, signal } from '@angular/core';
import { ClienteAuth } from '../../services/cliente-auth';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-cliente',
    imports: [FormsModule, RouterLink],
  templateUrl: './login-cliente.html',
  styleUrl: './login-cliente.css',
})
export class LoginCliente  {
  private auth   = inject(ClienteAuth);
  private router = inject(Router);

  correo     = '';
  contrasena = '';
  loading    = signal(false);
  error      = signal('');

  entrar(): void {
    this.error.set('');
    this.loading.set(true);

    this.auth.login(this.correo, this.contrasena).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['cliente/solicitudes']);
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(e?.error?.error ?? 'Error de conexión');
      },
    });
  }
}
