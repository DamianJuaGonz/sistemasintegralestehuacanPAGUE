import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
   //standalone: true,
  selector: 'app-login-admin',
 
  imports: [FormsModule],
  templateUrl: './login-admin.html',
  styleUrl: './login-admin.css',
})
export class LoginAdmin {
  private auth2   = inject(Auth);
  private router = inject(Router);

  gmail      = '';
  contrasena = '';
  loading    = signal(false);
  error      = signal('');

  entrar(): void {
    this.error.set('');
    this.loading.set(true);

    this.auth2.login(this.gmail, this.contrasena).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.error ?? 'Error de conexión');
      },
    });
  }
}
