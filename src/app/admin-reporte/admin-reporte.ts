import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClienteAuth, ReporteTrabajo } from '../services/cliente-auth';

@Component({
  selector: 'app-admin-reporte',
  imports: [FormsModule],
  templateUrl: './admin-reporte.html',
  styleUrl: './admin-reporte.css',
})
export class AdminReporte {
  private svc   = inject(ClienteAuth);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ordenId = 0;
  reporte = signal<ReporteTrabajo | null>(null);
  msg     = signal('');
  finalizada = signal(false);

  // Formulario
  fecha             = new Date().toISOString().slice(0, 10);
  fecha_ejecucion   = '';
  descripcion_trabajo = '';
  observaciones     = '';
  fotos: { base64?: string; descripcion: string }[] = [
    { descripcion: '' }, { descripcion: '' }, { descripcion: '' }, { descripcion: '' },
  ];
  firma_cliente_b64 = '';
  firma_tecnico_b64 = '';

  constructor() {
    this.ordenId = Number(this.route.snapshot.paramMap.get('ordenId') ?? 0);
    this.cargar();
  }

  cargar(): void {
    this.svc.adminObtenerReporte(this.ordenId).subscribe({
      next: (r) => {
        const rep = r.reporte;
        this.reporte.set(rep);
        this.finalizada.set(rep['estado_orden'] === 'Finalizada');
        this.fecha             = rep.fecha ?? this.fecha;
        this.fecha_ejecucion   = rep.fecha_ejecucion ?? '';
        this.descripcion_trabajo = rep.descripcion_trabajo ?? '';
        this.observaciones     = rep.observaciones ?? '';
        this.fotos = [1,2,3,4].map(n => ({
          base64: undefined,
          descripcion: (rep as any)[`descripcion${n}`] ?? '',
        }));
      },
      error: (e) => {
        if (e?.status === 404) { this.reporte.set(null); return; } // aún no existe
        this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido'));
      },
    });
  }

  onFoto(i: number, ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => (this.fotos[i].base64 = r.result as string);
    r.readAsDataURL(f);
  }

  onFirmaCliente(ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => (this.firma_cliente_b64 = r.result as string);
    r.readAsDataURL(f);
  }
  onFirmaTecnico(ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => (this.firma_tecnico_b64 = r.result as string);
    r.readAsDataURL(f);
  }

  guardar(): void {
    this.msg.set('');
    const payload: any = {
      orden_trabajo_id: this.ordenId,
      fecha: this.fecha || null,
      fecha_ejecucion: this.fecha_ejecucion || null,
      descripcion_trabajo: this.descripcion_trabajo || null,
      observaciones: this.observaciones || null,
      firma_cliente_base64: this.firma_cliente_b64 || null,
      firma_tecnico_base64: this.firma_tecnico_b64 || null,
    };
    this.fotos.forEach((f, i) => {
      const n = i + 1;
      if (f.base64)              payload[`foto${n}_base64`]   = f.base64;
      if (f.descripcion !== '')  payload[`descripcion${n}`]   = f.descripcion;
    });
    this.svc.adminCrearReporte(payload).subscribe({
      next: (r) => {
        this.msg.set(`Reporte ${r.reporte_id} guardado ✓`);
        this.cargar();
      },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  descargar(): void {
    this.svc.descargarPdfReporte(this.ordenId, true).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      },
      error: () => this.msg.set('Error al generar PDF'),
    });
  }

  finalizar(): void {
    if (!confirm('¿Finalizar la orden? Esta acción no se puede deshacer.')) return;
    this.svc.adminFinalizarOrden(this.ordenId).subscribe({
      next: () => { this.msg.set('Orden Finalizada ✓'); this.cargar(); },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  volver(): void { this.router.navigate(['/dashboard/ordenes']); }
}
