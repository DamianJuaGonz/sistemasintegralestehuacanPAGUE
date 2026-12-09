import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
export interface Checklist {
  id?: number;
  orden_trabajo_id: number;
  solicitud_id?: number;
  respuesta_solicitud_id?: number;
  cliente?: string;
  fecha?: string;
  notas?: string;
  [k: string]: any;   // cant_*, entrada_*, salida_*
}

export interface ATS {
  id?: number;
  solicitud_id: number;
  respuesta_solicitud_id: number;
  orden_trabajo_id?: number | null;
  area?: string;
  ubicacion?: string;
  fecha?: string;
  elaboro_nombre?: string;
  elaboro_fecha?: string | null;
  reviso_nombre?: string;
  reviso_fecha?: string | null;
  autorizo_nombre?: string;
  autorizo_fecha?: string | null;
}
export interface OrdenTrabajo {
  id?: number;
  solicitud_id?: number;
  respuesta_solicitud_id?: number;
  fecha?: string;
  tipo_trabajo?: string;
  equipo_sistema?: string;
  requiere_ats?: boolean;          // ← NUEVO
  // actividades, materiales, personal, programación...
  [k: string]: any;
}
export interface Cliente {
  id?: number;
  nombre: string;
  telefono?: string;
  empresa?: string;
  razon_social?: string;
  rfc?: string;
  cfdi?: string;
  cp_fiscal?: string;
  regimen_fiscal?: string;
  direccion_fiscal?: string;
  correo_facturacion?: string;
  correo_contacto: string;
  fecha_registro?: string;
  hora_registro?: string;
}

 
export interface Solicitud {
  id?: number;
  cliente_id?: number;
  fecha?: string;
  ubicacion_sucursal?: string;
  direccion?: string;
  area_equipo?: string;
  responsable_sitio?: string;
  telefono_contacto?: string;
  descripcion_problema?: string;
  estado_visible?: string;
  respuesta_id?: number | null;
  total_final?: number | null;
  fecha_trabajo?: string | null;
}

export interface ReporteTrabajo {
  id?: number;
  orden_trabajo_id: number;
  solicitud_id?: number;
  respuesta_solicitud_id?: number;
  fecha?: string;
  fecha_ejecucion?: string;
  descripcion_trabajo?: string;
  observaciones?: string;
  foto1?: string; descripcion1?: string;
  foto2?: string; descripcion2?: string;
  foto3?: string; descripcion3?: string;
  foto4?: string; descripcion4?: string;
  firma_cliente?: string | null;
  firma_tecnico?: string | null;
  estado_orden?: string;
}


export interface Respuesta {
  id?: number;
  solicitud_id: number;
  fecha?: string;
  fecha_trabajo?: string | null;
  hora_inicio?: string | null;
  tiempo_estimacion?: string | null;
  hora_termino_est?: string | null;
  tecnico_asignado?: string | null;
  // items 1..7 dinámicos
  [k: string]: any;
  total_antes_iva?: number;
  total_final?: number;
  estado_orden?: string;
  firma_cliente?: string | null;
  firma_admin?: string | null;
}
interface LoginResp { success: boolean; token: string; expira: string; cliente: Cliente; }

@Injectable({ providedIn: 'root' })
export class ClienteAuth  {
  private http = inject(HttpClient);

  // En dev: http://localhost/server/api.php
  // En prod: https://tudominio.com/api.php
  private API = 'https://parapruebas.shop/api.php';

   // ---------------- Sesión ----------------
  login(correo_contacto: string, contrasena: string): Observable<LoginResp> {
    return this.http
      .post<LoginResp>(`${this.API}?zona=cliente&accion=login`, { correo_contacto, contrasena })
      .pipe(tap(res => {
        if (res.success) {
          localStorage.setItem('cli_token', res.token);
          localStorage.setItem('cli_expira', res.expira);
          localStorage.setItem('cli_user', JSON.stringify(res.cliente));
        }
      }));
  }



  
adminGuardarChecklist(payload: any): Observable<{
  success: boolean;
  checklist_id: number;
  mensaje: string;                 // ← añadir
}> {
  return this.http.post<{
    success: boolean;
    checklist_id: number;
    mensaje: string;
  }>(
    `${this.API}?zona=admin&accion=checklist_guardar`, payload,
    { headers: this.adminHeaders() });
}

adminObtenerChecklist(ordenTrabajoId: number): Observable<{ success: boolean; checklist: Checklist }> {
  return this.http.get<{ success: boolean; checklist: Checklist }>(
    `${this.API}?zona=admin&accion=checklist_obtener&orden_trabajo_id=${ordenTrabajoId}`,
    { headers: this.adminHeaders() });
}

descargarPdfChecklist(ordenTrabajoId: number): Observable<Blob> {
  return this.descargarPdf('checklist' as any, ordenTrabajoId, true);
}

// ---- ADMIN ----
adminCrearReporte(payload: any): Observable<{ success: boolean; reporte_id: number; firmas: { cliente: boolean; tecnico: boolean } }> {
  return this.http.post<{ success: boolean; reporte_id: number; firmas: { cliente: boolean; tecnico: boolean } }>(
    `${this.API}?zona=admin&accion=reporte_crear`, payload,
    { headers: this.adminHeaders() });
}

adminObtenerReporte(ordenTrabajoId: number): Observable<{ success: boolean; reporte: ReporteTrabajo }> {
  return this.http.get<{ success: boolean; reporte: ReporteTrabajo }>(
    `${this.API}?zona=admin&accion=reporte_obtener&orden_trabajo_id=${ordenTrabajoId}`,
    { headers: this.adminHeaders() });
}




adminFinalizarOrden(ordenTrabajoId: number): Observable<any> {
  return this.http.post(`${this.API}?zona=cliente&accion=orden_finalizar`,
    { orden_trabajo_id: ordenTrabajoId }, { headers: this.adminHeaders() });
}


adminFirmarReporte(ordenTrabajoId: number, rol: 'cliente'|'tecnico', firma_base64: string): Observable<any> {
  return this.http.post(`${this.API}?zona=cliente&accion=reporte_firmar`,
    { orden_trabajo_id: ordenTrabajoId, rol, firma_base64 }, { headers: this.adminHeaders() });
}

// ---- CLIENTE ----
obtenerReporte(ordenTrabajoId: number): Observable<{ success: boolean; reporte: ReporteTrabajo }> {
  return this.http.get<{ success: boolean; reporte: ReporteTrabajo }>(
    `${this.API}?zona=cliente&accion=reporte_obtener&orden_trabajo_id=${ordenTrabajoId}`,
    { headers: this.authHeaders() });
}

firmarReporteCliente(ordenTrabajoId: number, firma_base64: string): Observable<any> {
  return this.http.post(`${this.API}?zona=cliente&accion=reporte_firmar`,
    { orden_trabajo_id: ordenTrabajoId, rol: 'cliente', firma_base64 },
    { headers: this.authHeaders() });
}

// ---- PDF ----
descargarPdfReporte(ordenTrabajoId: number, admin = false): Observable<Blob> {
  return this.descargarPdf('reporte_trabajo' as any, ordenTrabajoId, admin);
}
  // ---- ADMIN ----
adminCrearAts(payload: any): Observable<{ success: boolean; ats_id: number }> {
  return this.http.post<{ success: boolean; ats_id: number }>(
    `${this.API}?zona=admin&accion=ats_crear`, payload,
    { headers: this.adminHeaders() });
}

adminFirmarAts(atsId: number, rol: 'elaboro'|'reviso'|'autorizo', nombre: string, firma_base64: string): Observable<any> {
  return this.http.post(`${this.API}?zona=admin&accion=ats_firmar`,
    { ats_id: atsId, rol, nombre, firma_base64 }, { headers: this.adminHeaders() });
}

adminObtenerAts(id: number): Observable<{ success: boolean; ats: ATS }> {
  return this.http.get<{ success: boolean; ats: ATS }>(
    `${this.API}?zona=admin&accion=ats_obtener&id=${id}`,
    { headers: this.adminHeaders() });
}

// ---- CLIENTE ----
obtenerAts(id: number): Observable<{ success: boolean; ats: ATS }> {
  return this.http.get<{ success: boolean; ats: ATS }>(
    `${this.API}?zona=admin&accion=ats_obtener&id=${id}`,
    { headers: this.authHeaders() });
}

// ---- PDF ----
descargarPdfAts(id: number, admin = false): Observable<Blob> {
  return this.descargarPdf('ats' as any, id, admin);
}

  logout(): void {
    const token = this.getToken();
    if (token) {
      this.http.post(`${this.API}?zona=cliente&accion=logout`, {}, { headers: this.authHeaders() })
        .subscribe({ next: () => {}, error: () => {} });
    }
    localStorage.removeItem('cli_token');
    localStorage.removeItem('cli_expira');
    localStorage.removeItem('cli_user');
  }

listarOrdenes(estado = ''): Observable<{ success: boolean; ordenes: any[] }> {
  const qs = estado ? `&estado=${encodeURIComponent(estado)}` : '';
  return this.http.get<{ success: boolean; ordenes: any[] }>(
    `${this.API}?zona=cliente&accion=orden_listar${qs}`,
    { headers: this.authHeaders() });
}

  getToken(): string | null  { return localStorage.getItem('cli_token'); }
  isLoggedIn(): boolean      { return !!this.getToken(); }
  getUser(): Cliente | null {
    const raw = localStorage.getItem('cli_user');
    return raw ? JSON.parse(raw) as Cliente : null;
  }

  private authHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.getToken() ?? ''}` });
  }

  // ---------------- Registro / perfil propio ----------------
  registrar(data: Cliente & { contrasena: string }): Observable<any> {
    return this.http.post(`${this.API}?zona=cliente&accion=registro`, data);
  }

  perfil(): Observable<{ success: boolean; cliente: Cliente }> {
    return this.http.get<{ success: boolean; cliente: Cliente }>(
      `${this.API}?zona=cliente&accion=perfil`, { headers: this.authHeaders() });
  }

  actualizar(data: Partial<Cliente>): Observable<any> {
    return this.http.put(`${this.API}?zona=cliente&accion=actualizar`, data,
      { headers: this.authHeaders() })
      .pipe(tap(() => {
        const actual = this.getUser();
        if (actual) localStorage.setItem('cli_user', JSON.stringify({ ...actual, ...data }));
      }));
  }

  cambiarPassword(actual: string, nueva: string, confirmacion: string): Observable<any> {
    return this.http.post(`${this.API}?zona=cliente&accion=cambiar_password`,
      { actual, nueva, confirmacion }, { headers: this.authHeaders() });
  }

  baja(contrasena: string): Observable<any> {
    return this.http.post(`${this.API}?zona=cliente&accion=baja`, { contrasena },
      { headers: this.authHeaders() })
      .pipe(tap(() => this.logout()));
  }

  // ---------------- Admin (usa token de login_admin) ----------------
  private adminHeaders(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${localStorage.getItem('token') ?? ''}` });
  }

  adminListar(): Observable<{ success: boolean; clientes: Cliente[] }> {
    return this.http.get<{ success: boolean; clientes: Cliente[] }>(
      `${this.API}?zona=cliente&accion=admin&accionCRUD=listar`,
      { headers: this.adminHeaders() });
  }

  adminObtener(id: number): Observable<{ success: boolean; cliente: Cliente }> {
    return this.http.get<{ success: boolean; cliente: Cliente }>(
      `${this.API}?zona=cliente&accion=admin&accionCRUD=obtener&id=${id}`,
      { headers: this.adminHeaders() });
  }

  adminEliminar(id: number): Observable<any> {
    return this.http.get(
      `${this.API}?zona=cliente&accion=admin&accionCRUD=eliminar&id=${id}`,
      { headers: this.adminHeaders() });
  }

  adminCrear(data: Cliente & { contrasena: string }): Observable<any> {
    return this.http.post(
      `${this.API}?zona=cliente&accion=admin&accionCRUD=crear`, data,
      { headers: this.adminHeaders() });
  }

  adminActualizar(id: number, data: Partial<Cliente> & { contrasena?: string }): Observable<any> {
    return this.http.put(
      `${this.API}?zona=cliente&accion=admin&accionCRUD=actualizar&id=${id}`, data,
      { headers: this.adminHeaders() });
  }




crearSolicitud(data: Partial<Solicitud>): Observable<any> {
  return this.http.post(`${this.API}?zona=cliente&accion=solicitud_crear`, data,
    { headers: this.authHeaders() });
}

listarSolicitudes(): Observable<{ success: boolean; solicitudes: Solicitud[] }> {
  return this.http.get<{ success: boolean; solicitudes: Solicitud[] }>(
    `${this.API}?zona=cliente&accion=solicitud_listar`, { headers: this.authHeaders() });
}
obtenerSolicitud(id: number): Observable<{ success: boolean; solicitud: Solicitud }> {
  return this.http.get<{ success: boolean; solicitud: Solicitud }>(
    `${this.API}?zona=cliente&accion=solicitud_obtener&id=${id}`, { headers: this.authHeaders() });
}

adminCrearRespuesta(data: Partial<Respuesta>): Observable<any> {
  return this.http.post(`${this.API}?zona=admin&accion=respuesta_crear`, data,
    { headers: this.adminHeaders() });
}
adminListarRespuestas(estado = '', q = ''): Observable<{ success: boolean; respuestas: any[] }> {
  const qs = new URLSearchParams();
  if (estado) qs.set('estado', estado);
  if (q)      qs.set('q', q);
  return this.http.get<{ success: boolean; respuestas: any[] }>(
    `${this.API}?zona=admin&accion=respuesta_listar&${qs.toString()}`,
    { headers: this.adminHeaders() });
}
adminListarSolicitudes(opts: { sinRespuesta?: boolean; estado?: string; q?: string } = {})
  : Observable<{ success: boolean; solicitudes: any[] }> {
  const qs = new URLSearchParams();
  if (opts.sinRespuesta) qs.set('sin_respuesta', '1');
  if (opts.estado)       qs.set('estado', opts.estado);
  if (opts.q)            qs.set('q', opts.q);
  return this.http.get<{ success: boolean; solicitudes: any[] }>(
    `${this.API}?zona=admin&accion=solicitud_listar_admin&${qs.toString()}`,
    { headers: this.adminHeaders() });
}
// ---- Cliente / admin: obtener ----
obtenerRespuesta(id: number): Observable<{ success: boolean; respuesta: Respuesta }> {
  return this.http.get<{ success: boolean; respuesta: Respuesta }>(
    `${this.API}?zona=cliente&accion=respuesta_obtener&id=${id}`,
    { headers: this.authHeaders() });
}
adminObtenerRespuesta(id: number): Observable<{ success: boolean; respuesta: Respuesta }> {
  return this.http.get<{ success: boolean; respuesta: Respuesta }>(
    `${this.API}?zona=admin&accion=respuesta_obtener&id=${id}`,
    { headers: this.adminHeaders() });
}

// ---- Cliente: aceptar / rechazar ----
aceptarRespuesta(respuesta_id: number, firma_cliente_base64?: string): Observable<any> {
  return this.http.post(`${this.API}?zona=cliente&accion=respuesta_aceptar`,
    { respuesta_id, firma_cliente_base64 }, { headers: this.authHeaders() });
}
rechazarRespuesta(respuesta_id: number): Observable<any> {
  return this.http.post(`${this.API}?zona=cliente&accion=respuesta_rechazar`,
    { respuesta_id }, { headers: this.authHeaders() });
}

// ---- PDFs ----
urlPdf(tipo: 'presupuesto'|'respuesta_servicio', id: number, admin = false): string {
  return `${this.API}?zona=${admin?'admin':'cliente'}&accion=pdf_generar&tipo=${tipo}&id=${id}`;
}
descargarPdf(tipo: 'presupuesto'|'respuesta_servicio'|'orden_trabajo'|'ats'|'checklist'|'reporte_trabajo', id: number, admin = false): Observable<Blob> {
  return this.http.get(this.urlPdf(tipo as any, id, admin), {
    headers: admin ? this.adminHeaders() : this.authHeaders(),
    responseType: 'blob'
  });
}

obtenerOrdenPorSolicitud(solicitud_id: number): Observable<{ success: boolean; orden_id: number }> {
  return this.http.get<{ success: boolean; orden_id: number }>(
    `${this.API}?zona=cliente&accion=orden_por_solicitud&solicitud_id=${solicitud_id}`,
    { headers: this.authHeaders() });
}
adminListarRespuestasProgramadas(): Observable<{ success: boolean; respuestas: any[] }> {
  return this.http.get<{ success: boolean; respuestas: any[] }>(
    `${this.API}?zona=admin&accion=respuesta_programadas`,
    { headers: this.adminHeaders() });
}
// ---- ADMIN: OT ----
// ✅ nuevo (con requiere_ats opcional)
/*adminCrearOrden(payload: any): Observable<{
  success: boolean;
  orden_id: number;
  requiere_ats: boolean;
  mensaje?: string;
}> {
  return this.http.post<{
    success: boolean;
    orden_id: number;
    requiere_ats: boolean;
    mensaje?: string;
  }>(`${this.API}?zona=admin&accion=orden_crear`, payload,
    { headers: this.adminHeaders() });
}
*/
adminCrearOrden(payload: any): Observable<{ success: boolean; orden_id: number; requiere_ats: boolean }> {
  return this.http.post<{ success: boolean; orden_id: number; requiere_ats: boolean }>(
    `${this.API}?zona=admin&accion=orden_crear`, payload,
    { headers: this.adminHeaders() });
}

adminListarOrdenes(estado = '', q = ''): Observable<{ success: boolean; ordenes: any[] }> {
  const qs = new URLSearchParams();
  if (estado) qs.set('estado', estado);
  if (q)      qs.set('q', q);
  return this.http.get<{ success: boolean; ordenes: any[] }>(
    `${this.API}?zona=cliente&accion=orden_listar&${qs.toString()}`,
    { headers: this.adminHeaders() });
}

adminObtenerOrden(id: number): Observable<{ success: boolean; orden: OrdenTrabajo }> {
  return this.http.get<{ success: boolean; orden: OrdenTrabajo }>(
    `${this.API}?zona=cliente&accion=orden_obtener&id=${id}`,
    { headers: this.adminHeaders() });
}

adminCambiarEstadoOrden(ordenId: number, estado: string): Observable<any> {
  return this.http.post(`${this.API}?zona=admin&accion=orden_cambiar_estado`,
    { orden_id: ordenId, estado }, { headers: this.adminHeaders() });
}

adminFirmarOrden(ordenId: number, firmas: { firma_tecnico_base64?: string; firma_responsable_sitio_base64?: string }): Observable<any> {
  return this.http.post(`${this.API}?zona=cliente&accion=orden_firmar`,
    { orden_id: ordenId, ...firmas }, { headers: this.adminHeaders() });
}

// ---- Cliente: ver OT ----
obtenerOrden(id: number): Observable<{ success: boolean; orden: OrdenTrabajo }> {
  return this.http.get<{ success: boolean; orden: OrdenTrabajo }>(
    `${this.API}?zona=cliente&accion=orden_obtener&id=${id}`,
    { headers: this.authHeaders() });
}

// ---- PDF (ya existe descargarPdf, solo amplía el tipo) ----
descargarPdfOrden(id: number, admin = false): Observable<Blob> {
  return this.descargarPdf('orden_trabajo' as any, id, admin);
}
}