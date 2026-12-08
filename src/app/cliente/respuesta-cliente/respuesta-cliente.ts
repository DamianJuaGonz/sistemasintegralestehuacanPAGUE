 
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClienteAuth, Respuesta } from '../../services/cliente-auth';
@Component({
  selector: 'app-respuesta-cliente',
  imports: [FormsModule],
  templateUrl: './respuesta-cliente.html',
  styleUrl: './respuesta-cliente.css',
})
export class RespuestaCliente {
  private svc = inject(ClienteAuth);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  resp = signal<Respuesta | null>(null);
  msg  = signal('');
  firma_cliente_base64 = '';

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.svc.obtenerRespuesta(id).subscribe({
      next: (r) => this.resp.set(r.respuesta),
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  onFirma(ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => (this.firma_cliente_base64 = reader.result as string);
    reader.readAsDataURL(f);
  }

  aceptar(): void {
    const r = this.resp(); if (!r?.id) return;
    this.svc.aceptarRespuesta(r.id, this.firma_cliente_base64 || undefined).subscribe({
      next: () => { this.msg.set('Aceptada ✓'); this.router.navigate(['/cliente/solicitudes']); },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  rechazar(): void {
    const r = this.resp(); if (!r?.id) return;
    if (!confirm('¿Rechazar la propuesta?')) return;
    this.svc.rechazarRespuesta(r.id).subscribe({
      next: () => { this.msg.set('Rechazada'); this.router.navigate(['/cliente/solicitudes']); },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  descargarPresupuesto(): void {
    const r = this.resp(); if (!r?.id) return;
    this.svc.descargarPdf('presupuesto', r.id).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      },
    });
  }
}

