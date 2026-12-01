import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClienteAuth, Cliente } from '../../services/cliente-auth';

@Component({
  selector: 'app-configuracion',
  imports: [FormsModule, RouterLink],
  templateUrl: './configuracion.html',
  styleUrl: './configuracion.css',
})
export class Configuracion  implements OnInit {
  private auth   = inject(ClienteAuth);
  private router = inject(Router);

  campos = [
    { key: 'nombre',             label: 'Nombre',                type: 'text'  },
    { key: 'correo_contacto',    label: 'Correo de contacto',    type: 'email' },
    { key: 'telefono',           label: 'Teléfono',              type: 'text'  },
    { key: 'empresa',            label: 'Empresa',               type: 'text'  },
    { key: 'razon_social',       label: 'Razón social',          type: 'text'  },
    { key: 'rfc',                label: 'RFC',                   type: 'text'  },
    { key: 'cfdi',               label: 'CFDI',                  type: 'text'  },
    { key: 'cp_fiscal',          label: 'CP fiscal',             type: 'text'  },
    { key: 'regimen_fiscal',     label: 'Régimen fiscal',        type: 'text'  },
    { key: 'direccion_fiscal',   label: 'Dirección fiscal',      type: 'text'  },
    { key: 'correo_facturacion', label: 'Correo de facturación', type: 'email' },
  ] as const;

  datos: Partial<Cliente> = {};
  pass      = { actual: '', nueva: '', confirmacion: '' };
  passBaja  = '';

  msgDatos = signal('');
  msgPass  = signal('');
  msgBaja  = signal('');

  ngOnInit(): void {
    this.datos = { ...(this.auth.getUser() ?? {}) };
    // refresca del server
    this.auth.perfil().subscribe({
      next: (r) => {
        this.datos = { ...r.cliente };
        localStorage.setItem('cli_user', JSON.stringify(r.cliente));
      },
      error: () => { /* si falla, dejamos lo local */ }
    });
  }

  guardarDatos(): void {
    this.msgDatos.set('');
    this.auth.actualizar(this.datos).subscribe({
      next: () => this.msgDatos.set('Datos guardados ✓'),
      error: (e) => this.msgDatos.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  cambiarPass(): void {
    this.msgPass.set('');
    this.auth.cambiarPassword(this.pass.actual, this.pass.nueva, this.pass.confirmacion).subscribe({
      next: () => {
        this.msgPass.set('Contraseña actualizada ✓');
        this.pass = { actual: '', nueva: '', confirmacion: '' };
      },
      error: (e) => this.msgPass.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  baja(): void {
    if (!confirm('¿Seguro que quieres eliminar tu cuenta? Esta acción no se puede deshacer.')) return;
    this.msgBaja.set('');
    this.auth.baja(this.passBaja).subscribe({
      next: () => {
        alert('Cuenta eliminada');
        this.router.navigate(['/cliente/login']);
      },
      error: (e) => this.msgBaja.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }
}