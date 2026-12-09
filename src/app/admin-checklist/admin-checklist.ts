import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClienteAuth, Checklist } from '../services/cliente-auth';

type Herramienta = { key: string; label: string };


@Component({
  selector: 'app-admin-checklist',
  imports: [FormsModule],
  templateUrl: './admin-checklist.html',
  styleUrl: './admin-checklist.css',
})
export class AdminChecklist  {
  private svc   = inject(ClienteAuth);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ordenId = 0;
  existe   = signal(false);
  finalizada = signal(false);
  msg      = signal('');

  // Estado del formulario
  cliente = '';
  fecha   = new Date().toISOString().slice(0, 10);
  notas   = '';

  // Mapa: { desarmadores: { cant: 0, entrada: false, salida: false }, ... }
  items = signal<Record<string, { cant: number | null; entrada: boolean; salida: boolean }>>({});

  // Catálogo (mismo orden que el PDF y que el CREATE TABLE)
  herramientas: Herramienta[] = [
    { key: 'desarmadores',           label: 'Desarmadores' },
    { key: 'pinzas_corte',           label: 'Pinzas de corte' },
    { key: 'pinzas_punta',           label: 'Pinzas de punta' },
    { key: 'pinzas_electricista',    label: 'Pinzas de electricista' },
    { key: 'pelacables',             label: 'Pelacables' },
    { key: 'crimpadora',             label: 'Crimpadora' },
    { key: 'cutter',                 label: 'Cutter' },
    { key: 'taladro',                label: 'Taladro' },
    { key: 'brocas',                 label: 'Juego de brocas' },
    { key: 'flexometro',             label: 'Flexómetro' },
    { key: 'guia_pasacables',        label: 'Guía pasacables' },
    { key: 'llaves_allen',           label: 'Llaves Allen' },
    { key: 'martillo',               label: 'Martillo' },
    { key: 'multimetro',             label: 'Multímetro' },
    { key: 'escalera',               label: 'Escalera' },
    { key: 'destornillador_impacto', label: 'Destornillador de impacto' },
    { key: 'puntas_impacto',         label: 'Puntas para destornillador' },
    { key: 'probador_continuidad',   label: 'Probador de continuidad' },
    { key: 'fuente_prueba',          label: 'Fuente de alimentación' },
    { key: 'laptop',                 label: 'Laptop' },
    { key: 'dispositivo_movil',      label: 'Dispositivo móvil' },
    { key: 'programador',            label: 'Programador / interfaz' },
    { key: 'bateria_prueba',         label: 'Batería de prueba' },
    { key: 'cable_alarma',           label: 'Cable alarma' },
    { key: 'cable_utp',              label: 'Cable UTP' },
    { key: 'cable_duplex',           label: 'Cable dúplex' },
    { key: 'terminales',             label: 'Terminales eléctricas' },
    { key: 'resistencias_eol',       label: 'Resistencias EOL' },
    { key: 'cinta_aislar',           label: 'Cinta de aislar' },
    { key: 'cinchos',                label: 'Cinchos' },
    { key: 'tornillos',              label: 'Tornillos' },
  ];

  constructor() {
    this.ordenId = Number(this.route.snapshot.paramMap.get('ordenId') ?? 0);
    this.initVacio();
    this.cargar();
  }

  private initVacio(): void {
    const base: Record<string, { cant: number | null; entrada: boolean; salida: boolean }> = {};
    for (const h of this.herramientas) base[h.key] = { cant: null, entrada: false, salida: false };
    this.items.set(base);
  }

  cargar(): void {
    this.svc.adminObtenerChecklist(this.ordenId).subscribe({
      next: (r) => {
        const cl = r.checklist;
        this.existe.set(true);
        this.finalizada.set(cl['estado_orden'] === 'Finalizada');
        this.cliente = cl.cliente ?? '';
        this.fecha   = cl.fecha ?? this.fecha;
        this.notas   = cl.notas ?? '';

        const base = { ...this.items() };
        for (const h of this.herramientas) {
          base[h.key] = {
            cant:    cl[`cant_${h.key}`]    ?? null,
            entrada: !!cl[`entrada_${h.key}`],
            salida:  !!cl[`salida_${h.key}`],
          };
        }
        this.items.set(base);
      },
      error: (e) => {
        if (e?.status === 404) { this.existe.set(false); return; }
        this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido'));
      },
    });
  }

  guardar(): void {
    this.msg.set('');
    const payload: any = {
      orden_trabajo_id: this.ordenId,
      cliente: this.cliente || null,
      fecha:   this.fecha   || null,
      notas:   this.notas   || null,
    };
    const it = this.items();
    for (const h of this.herramientas) {
      payload[`cant_${h.key}`]    = it[h.key].cant;
      payload[`entrada_${h.key}`] = it[h.key].entrada ? 1 : 0;
      payload[`salida_${h.key}`]  = it[h.key].salida  ? 1 : 0;
    }
    this.svc.adminGuardarChecklist(payload).subscribe({
      next: (r) => { this.msg.set(r.mensaje + ' ✓'); this.existe.set(true); },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  descargar(): void {
    this.svc.descargarPdfChecklist(this.ordenId).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      },
      
      error: () => this.msg.set('Error al generar PDF'),
   
    });
  }

  volver(): void { this.router.navigate(['/dashboard/ordenes']); }
}
