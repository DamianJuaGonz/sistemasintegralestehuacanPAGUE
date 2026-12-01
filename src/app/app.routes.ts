import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import path from 'path';
import { LandinPage } from './landin-page/landin-page';
import { PrimerCabeceraPagina } from './primer-cabecera-pagina/primer-cabecera-pagina';
import { PrimerSpseudoPieMapaPAGINA } from './primer-spseudo-pie-mapa-pagina/primer-spseudo-pie-mapa-pagina';
import { PrimerPiePagina } from './primer-pie-pagina/primer-pie-pagina';
import { authGuard } from './guards/auth-guard';
import { LoginAdmin } from './login-admin/login-admin';
import { clienteGuard } from './guards/cliente-guard';
export const routes: Routes = [
    //{path: '', component: LandinPage}, 
    
    
    { path: 'login',     loadComponent: () => import('./login-admin/login-admin').then(m => m.LoginAdmin) },
   


    { path: 'cliente/registro', loadComponent: () => import('./cliente/registro/registro').then(m => m.Registro) },
   { path: 'cliente/login',    loadComponent: () => import('./cliente/login-cliente/login-cliente').then(m => m.LoginCliente) },
    { path: 'dashboard', loadComponent: () => import('./panel-admin/panel-admin').then(m => m.PanelAdmin), canActivate: [authGuard] },
  //{ path: 'cliente/perfil',   loadComponent: () => import('./cliente/perfil/perfil').then(m => m.Perfil), canActivate: [clienteGuard] },
  

   // { path: '',   component: LandinPage},
/*
  { path: 'cliente/registro', loadComponent: () => import('./cliente/registro/registro').then(m => m.Registro) },
  { path: 'cliente/login',    loadComponent: () => import('./cliente/login-cliente/login-cliente').then(m => m.LoginCliente) },
  { path: 'cliente/perfil',   loadComponent: () => import('./cliente/perfil/perfil').then(m => m.Perfil), canActivate: [clienteGuard] },
  { path: 'cliente/configuracion', loadComponent: () => import('./cliente/configuracion/configuracion').then(m => m.Configuracion), canActivate: [clienteGuard] },
*/
    //
    { path: 'login-admin', component: LoginAdmin},

    { path: '',   component: LandinPage, pathMatch: 'full' },
    { path: '**', component: LandinPage},

];
