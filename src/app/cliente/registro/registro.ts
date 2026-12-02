import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ClienteAuth } from '../../services/cliente-auth';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [FormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private auth   = inject(ClienteAuth);
  private router = inject(Router);

  campos = [
    { key: 'nombre',             label: 'Nombre *',                type: 'text'  },
    { key: 'correo_contacto',    label: 'Correo de contacto *',    type: 'email' },
    { key: 'telefono',           label: 'Teléfono',                type: 'text'  },
    { key: 'empresa',            label: 'Empresa',                 type: 'text'  },
    { key: 'razon_social',       label: 'Razón social',            type: 'text'  },
    { key: 'rfc',                label: 'RFC',                     type: 'text'  },
    { key: 'cfdi',               label: 'CFDI',                    type: 'text'  },
    { key: 'cp_fiscal',          label: 'CP fiscal',               type: 'text'  },
    { key: 'regimen_fiscal',     label: 'Régimen fiscal',          type: 'text'  },
    { key: 'direccion_fiscal',   label: 'Dirección fiscal',        type: 'text'  },
    { key: 'correo_facturacion', label: 'Correo de facturación',   type: 'email' },
  ] as const;

  data: any = {};
  contrasena = '';
  loading    = signal(false);
  error      = signal('');
  exito      = signal('');

  enviar(): void {
    this.error.set(''); this.exito.set('');

    if (!this.data.nombre || !this.data.correo_contacto || !this.contrasena) {
      this.error.set('Nombre, correo de contacto y contraseña son obligatorios');
      return;
    }

    this.loading.set(true);

    this.auth.registrar({ ...this.data, contrasena: this.contrasena }).subscribe({
      next: (r) => {
        this.loading.set(false);
        this.exito.set('Registro exitoso. Redirigiendo al login...');
        setTimeout(() => this.router.navigate(['/cliente/login']), 1200);
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(e?.error?.error ?? 'Error al registrar');
      },
    });
  }
}
