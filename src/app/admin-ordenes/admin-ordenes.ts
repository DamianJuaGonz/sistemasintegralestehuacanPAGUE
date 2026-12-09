 
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClienteAuth, OrdenTrabajo } from '../services/cliente-auth';
import { CommonModule } from '@angular/common';

import { OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router'; 
@Component({
  selector: 'app-admin-ordenes',
  imports: [FormsModule,CommonModule ],
  templateUrl: './admin-ordenes.html',
  styleUrl: './admin-ordenes.css',
})
export class AdminOrdenes {
  private svc = inject(ClienteAuth);
  private router = inject(Router);  
  lista = signal<any[]>([]);
  msg   = signal('');
  programadas = signal<any[]>([]);   
  // Para crear
  respuesta_solicitud_id = 0;

  // 👇 aquí está el cambio: tipo laxo SOLO para el template
form: Partial<OrdenTrabajo> & Record<string, any> = {
  tipo_trabajo: '', equipo_sistema: '',
  requiere_ats: false,                                  // ← NUEVO
  actividad1: '', actividad2: '', actividad3: '', actividad4: '', actividad5: '',
  material1: '', cantidad1: 0, descripcion_mat1: '',
  material2: '', cantidad2: 0, descripcion_mat2: '',
  material3: '', cantidad3: 0, descripcion_mat3: '',
  material4: '', cantidad4: 0, descripcion_mat4: '',
  tecnico_responsable: '', tecnico_apoyo: '', supervisor: '',
  fecha_programada: '', hora_inicio: '', tiempo_estimado: '', hora_termino: '',
  medio_traslado: '', observaciones: '',
};

  firma_tecnico_base64 = '';
  firma_responsable_base64 = '';

  constructor() { this.cargar(); this.cargarProgramadas();     }

 cargar(): void {
    this.svc.adminListarOrdenes().subscribe({
      next: (r) => this.lista.set(r.ordenes),
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  cargarProgramadas(): void {               // ← NUEVO
    this.svc.adminListarRespuestasProgramadas().subscribe({
      next: (r) => this.programadas.set(r.respuestas),
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  // Prellenar algunos campos al elegir la respuesta (opcional, pero cómodo)
  onSelectProgramada(): void {              // ← NUEVO
    const p = this.programadas().find(x => x.respuesta_id === this.respuesta_solicitud_id);
    if (!p) return;
    if (!this.form['fecha_programada'] && p.fecha_trabajo) {
      this.form['fecha_programada'] = p.fecha_trabajo;
    }
    if (!this.form['tecnico_responsable'] && p.tecnico_asignado) {
      this.form['tecnico_responsable'] = p.tecnico_asignado;
    }
  }

  onFirmaTec(ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => (this.firma_tecnico_base64 = r.result as string);
    r.readAsDataURL(f);
  }
  onFirmaResp(ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => (this.firma_responsable_base64 = r.result as string);
    r.readAsDataURL(f);
  }
// Firmar una orden existente (después de creada)
firmarExistente(ordenId: number): void {
  const tecnico = prompt('Ruta/base64 firma técnico (o vacío)') ?? undefined;
  const resp    = prompt('Ruta/base64 firma responsable (o vacío)') ?? undefined;
  if (!tecnico && !resp) return;
  this.svc.adminFirmarOrden(ordenId, {
    firma_tecnico_base64: tecnico || undefined,
    firma_responsable_sitio_base64: resp || undefined,
  }).subscribe({
    next: () => { this.msg.set(`Firmas guardadas en OT #${ordenId}`); this.cargar(); },
    error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
  });
}

ultimaOrden   = signal<{ id: number; requiere_ats: boolean } | null>(null);

crear(): void {
  if (this.respuesta_solicitud_id <= 0) {
    this.msg.set('Selecciona una solicitud programada'); return;
  }
  const f = this.form;
  const payload: any = {
     respuesta_solicitud_id: this.respuesta_solicitud_id,

  tipo_trabajo: f['tipo_trabajo'],
  equipo_sistema: f['equipo_sistema'],
  requiere_ats: !!f['requiere_ats'],

  actividad1: f['actividad1'],
  actividad2: f['actividad2'],
  actividad3: f['actividad3'],
  actividad4: f['actividad4'],
  actividad5: f['actividad5'],

  material1: f['material1'],
  cantidad1: f['cantidad1'],
  descripcion_mat1: f['descripcion_mat1'],

  material2: f['material2'],
  cantidad2: f['cantidad2'],
  descripcion_mat2: f['descripcion_mat2'],

  material3: f['material3'],
  cantidad3: f['cantidad3'],
  descripcion_mat3: f['descripcion_mat3'],

  material4: f['material4'],
  cantidad4: f['cantidad4'],
  descripcion_mat4: f['descripcion_mat4'],

  tecnico_responsable: f['tecnico_responsable'],
  tecnico_apoyo: f['tecnico_apoyo'],
  supervisor: f['supervisor'],

  fecha_programada: f['fecha_programada'] || null,
  hora_inicio: f['hora_inicio'] || null,
  tiempo_estimado: f['tiempo_estimado'] || null,
  hora_termino: f['hora_termino'] || null,
  medio_traslado: f['medio_traslado'] || null,
  observaciones: f['observaciones'] || null,

  firma_tecnico_base64: this.firma_tecnico_base64 || undefined,
  firma_responsable_sitio_base64: this.firma_responsable_base64 || undefined,
};
  this.svc.adminCrearOrden(payload).subscribe({
    next: (r) => {
      this.msg.set(`Orden creada #${r.orden_id}` + (r.requiere_ats ? ' (requiere ATS)' : ''));
      this.ultimaOrden.set({ id: r.orden_id, requiere_ats: !!r.requiere_ats });
      this.respuesta_solicitud_id = 0;
      this.cargar(); this.cargarProgramadas();
    },
    error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
  });
}
  irAAts(): void {
    const u = this.ultimaOrden();
    if (!u?.requiere_ats) return;
    this.router.navigate(['/dashboard/ats', u.id]);
  }


  cambiar(ordenId: number, estado: string): void {
    this.svc.adminCambiarEstadoOrden(ordenId, estado).subscribe({
      next: () => { this.msg.set(`Orden #${ordenId} → ${estado}`); this.cargar(); },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }
irAChecklist(ordenId: number): void {
  this.router.navigate(['/dashboard/checklist', ordenId]);
}
irAReporte(ordenId: number): void {
  this.router.navigate(['/dashboard/reporte', ordenId]);
}

  verPdf(id: number): void {
    this.svc.descargarPdfOrden(id, true).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      },
      //Error al generar el
      error: () => this.msg.set(' PDF'),
    });
  }
}