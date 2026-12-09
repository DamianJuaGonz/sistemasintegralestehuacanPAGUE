import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClienteAuth, ATS } from '../services/cliente-auth';

@Component({
  selector: 'app-admin-ats',
  imports: [FormsModule],
  templateUrl: './admin-ats.html',
  styleUrl: './admin-ats.css',
})
export class AdminAts {
  private svc   = inject(ClienteAuth);
  private route = inject(ActivatedRoute);

  ordenTrabajoId = 0;
  ats = signal<ATS | null>(null);
  msg = signal('');

  // Alta
  area = ''; ubicacion = '';
  crearForm = {
    elaboro_nombre: '',
    reviso_nombre: '',
    autorizo_nombre: '',
  };
  firmasBase64 = { elaboro: '', reviso: '', autorizo: '' };

  // Firmar individual
  firmaRol: 'elaboro'|'reviso'|'autorizo' = 'elaboro';
  firmaNombre = '';
  firmaBase64 = '';

  constructor() {
    const otId = Number(this.route.snapshot.paramMap.get('ordenId') ?? 0);
    this.ordenTrabajoId = otId;
  }

  crear(): void {
    if (this.ordenTrabajoId <= 0) { this.msg.set('Falta orden_trabajo_id'); return; }
    const payload: any = {
      orden_trabajo_id: this.ordenTrabajoId,
      area: this.area,
      ubicacion: this.ubicacion,
      elaboro_nombre: this.crearForm.elaboro_nombre || null,
      reviso_nombre: this.crearForm.reviso_nombre || null,
      autorizo_nombre: this.crearForm.autorizo_nombre || null,
      elaboro_firma_base64: this.firmasBase64.elaboro || null,
      reviso_firma_base64: this.firmasBase64.reviso || null,
      autorizo_firma_base64: this.firmasBase64.autorizo || null,
    };
    this.svc.adminCrearAts(payload).subscribe({
      next: (r) => {
        this.msg.set(`ATS #${r.ats_id} creado`);
        this.cargar(r.ats_id);
      },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

cargar(atsId?: number): void {
  if (!atsId) return;
  this.svc.adminObtenerAts(atsId).subscribe({
    next: (r) => this.ats.set(r.ats),
    error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
  });
}

  onFirmaCrear(rol: 'elaboro'|'reviso'|'autorizo', ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => (this.firmasBase64[rol] = r.result as string);
    r.readAsDataURL(f);
  }

  onFirmaIndividual(ev: Event): void {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => (this.firmaBase64 = r.result as string);
    r.readAsDataURL(f);
  }

  firmar(): void {
    const a = this.ats(); if (!a?.id) return;
    if (!this.firmaNombre || !this.firmaBase64) { this.msg.set('Nombre y firma requeridos'); return; }
    this.svc.adminFirmarAts(a.id, this.firmaRol, this.firmaNombre, this.firmaBase64).subscribe({
      next: (r) => {
        this.msg.set(r.mensaje + (r.completo ? ' ✅' : ''));
        this.firmaNombre = ''; this.firmaBase64 = '';
        this.cargar(a.id!);
      },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  verPdf(): void {
    const a = this.ats(); if (!a?.id) return;
    this.svc.descargarPdfAts(a.id, true).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      },
      error: () => this.msg.set('Error al generar PDF'),
    });
  }
}
