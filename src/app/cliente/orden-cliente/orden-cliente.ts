 
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClienteAuth, OrdenTrabajo } from '../../services/cliente-auth';

@Component({
  selector: 'app-orden-cliente',
  imports: [],
  templateUrl: './orden-cliente.html',
  styleUrl: './orden-cliente.css',
})
export class OrdenCliente  {
  private svc   = inject(ClienteAuth);
  private route = inject(ActivatedRoute);

  orden = signal<OrdenTrabajo | null>(null);
  msg   = signal('');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.svc.obtenerOrden(id).subscribe({
      next: (r) => this.orden.set(r.orden),
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  descargar(): void {
    const o = this.orden(); if (!o?.id) return;
    this.svc.descargarPdfOrden(o.id, false).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      },
    });
  }
}
