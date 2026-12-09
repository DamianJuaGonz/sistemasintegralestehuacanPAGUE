import { Routes } from '@angular/router';
import { LandinPage } from './landin-page/landin-page';
import { authGuard } from './guards/auth-guard';
import { clienteGuard } from './guards/cliente-guard';

export const routes: Routes = [

  { path: 'dashboard/reporte/:ordenId',
  loadComponent: () => import('./admin-reporte/admin-reporte').then(m => m.AdminReporte),
  canActivate: [authGuard] },
  { path: 'dashboard/checklist/:ordenId',
  loadComponent: () => import('./admin-checklist/admin-checklist').then(m => m.AdminChecklist),
  canActivate: [authGuard] },
  
  { path: 'dashboard/ats/:ordenId',
  loadComponent: () => import('./admin-ats/admin-ats').then(m => m.AdminAts),
  canActivate: [authGuard] },
  
  { path: 'cliente/orden/:id',
  loadComponent: () => import('./cliente/orden-cliente/orden-cliente').then(m => m.OrdenCliente),
  canActivate: [clienteGuard] },


  { path: 'cliente/solicitudes',
  loadComponent: () => import('./cliente/solicitudes-cliente/solicitudes-cliente').then(m => m.SolicitudesCliente),
  canActivate: [clienteGuard] },
  { path: 'cliente/respuesta/:id',
  loadComponent: () => import('./cliente/respuesta-cliente/respuesta-cliente').then(m => m.RespuestaCliente),
  canActivate: [clienteGuard] },

  { path: 'dashboard/respuestas',
  loadComponent: () => import('./admin-respuestas/admin-respuestas').then(m => m.AdminRespuestas),
  canActivate: [authGuard] },

  { path: 'login-admin',
    loadComponent: () => import('./login-admin/login-admin').then(m => m.LoginAdmin) },

  { path: 'dashboard',
    loadComponent: () => import('./panel-admin/panel-admin').then(m => m.PanelAdmin),
    canActivate: [authGuard] },

  // Cliente (preparado)
  { path: 'cliente/registro',
    loadComponent: () => import('./cliente/registro/registro').then(m => m.Registro) },
 { path: 'dashboard/ordenes',
  loadComponent: () => import('./admin-ordenes/admin-ordenes').then(m => m.AdminOrdenes),
  canActivate: [authGuard] },
 
    { path: 'cliente/login',
    loadComponent: () => import('./cliente/login-cliente/login-cliente').then(m => m.LoginCliente) },
  { path: 'cliente/configuracion',
    loadComponent: () => import('./cliente/configuracion/configuracion').then(m => m.Configuracion),
    canActivate: [clienteGuard] },
  { path: 'cliente/perfil',
    loadComponent: () => import('./cliente/perfil/perfil').then(m => m.Perfil),
    canActivate: [clienteGuard] },

  { path: '',   component: LandinPage, pathMatch: 'full' },
  { path: '**', component: LandinPage },
];