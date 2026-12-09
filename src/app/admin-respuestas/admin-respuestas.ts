 
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClienteAuth } from '../services/cliente-auth';
@Component({
  selector: 'app-admin-respuestas',
  imports: [FormsModule],
  templateUrl: './admin-respuestas.html',
  styleUrl: './admin-respuestas.css',
})
export class AdminRespuestas {
  private svc = inject(ClienteAuth);

  lista = signal<any[]>([]);
  msg   = signal('');
  filtroEstado = '';

  solicitudesPendientes = signal<any[]>([]);
vista: 'solicitudes' | 'respuestas' = 'solicitudes';

  // Formulario de creación
  solicitud_id = 0;
  fecha_trabajo = '';
  hora_inicio = '';
  tiempo_estimacion = '';
  hora_termino_est = '';
  tecnico_asignado = '';
  items = Array.from({ length: 7 }, () => ({ descripcion: '', unidades: 0, precio_unitario: 0 }));
  firma_admin_base64 = '';

constructor() { this.cargar(); }
 
/*solicitudesPendientes = signal<any[]>([]);
vista: 'solicitudes' | 'respuestas' = 'solicitudes';

cargarSolicitudes(): void {
  this.svc.adminListarSolicitudes({ sinRespuesta: true }).subscribe({
    next: (r) => this.solicitudesPendientes.set(r.solicitudes),
    error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
  });
}*/



  cargar(): void {
    this.svc.adminListarRespuestas(this.filtroEstado).subscribe({
      next: (r) => this.lista.set(r.respuestas),
      error: (e) => this.msg.set('Error 23: ' + (e?.error?.error ?? 'desconocido')),
    });
  }
cargarSolicitudes(): void {
  this.svc.adminListarSolicitudes({ sinRespuesta: true }).subscribe({
    next: (r) => this.solicitudesPendientes.set(r.solicitudes),
    error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
  });
}
prepararRespuesta(solicitudId: number): void {
  this.solicitud_id = solicitudId;
  this.msg.set('Formulario cargado para la solicitud #' + solicitudId);
  // opcional: scroll al formulario
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
  onFileImagen(i: number, ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => (this.items[i] as any).imagen_base64 = reader.result;
    reader.readAsDataURL(f);
  }

  crear(): void {
    this.msg.set('');
    const payload: any = {
      solicitud_id: this.solicitud_id,
      fecha_trabajo: this.fecha_trabajo || null,
      hora_inicio:   this.hora_inicio   || null,
      tiempo_estimacion: this.tiempo_estimacion || null,
      hora_termino_est: this.hora_termino_est || null,
      tecnico_asignado: this.tecnico_asignado || null,
      firma_admin_base64: this.firma_admin_base64 || null,
    };
    this.items.forEach((it, i) => {
      const n = i + 1;
      payload[`descripcion${n}`]       = it.descripcion || null;
      payload[`unidades${n}`]          = it.unidades || null;
      payload[`precio_unitario${n}`]   = it.precio_unitario || null;
      payload[`imagen${n}_base64`]     = (it as any).imagen_base64 || null;
    });

    this.svc.adminCrearRespuesta(payload).subscribe({
      next: (r) => {
        this.msg.set(`Respuesta creada #${r.respuesta_id} — Total: $${r.total_final}`);
        this.cargar();
      },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  verPdf(tipo: 'presupuesto' | 'respuesta_servicio', id: number): void {
    this.svc.descargarPdf(tipo, id, true).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      },
      error: (e) => this.msg.set('Error al generar PDF'),
    });
  }


  onFirmaAdmin(ev: Event): void {
  const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
  const reader = new FileReader();
  reader.onload = () => (this.firma_admin_base64 = reader.result as string);
  reader.readAsDataURL(f);
}


}

