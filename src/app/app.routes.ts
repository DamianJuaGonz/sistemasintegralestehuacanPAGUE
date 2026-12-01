import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import path from 'path';
import { LandinPage } from './landin-page/landin-page';
import { PrimerCabeceraPagina } from './primer-cabecera-pagina/primer-cabecera-pagina';
import { PrimerSpseudoPieMapaPAGINA } from './primer-spseudo-pie-mapa-pagina/primer-spseudo-pie-mapa-pagina';
import { PrimerPiePagina } from './primer-pie-pagina/primer-pie-pagina';
import { authGuard } from './guards/auth-guard';
export const routes: Routes = [
    {path: '', component: LandinPage}, 
    
    
    { path: 'login',     loadComponent: () => import('./login-admin/login-admin').then(m => m.LoginAdmin) },
    { path: 'dashboard', loadComponent: () => import('./panel-admin/panel-admin').then(m => m.PanelAdmin), canActivate: [authGuard] },
    { path: '',   redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' },
    
    
    // Ruta principal
    //{path: 'PrimerCabeceraPaginaR', component: PrimerCabeceraPagina}, // Ruta principal
    {path: 'PrimerSpseudoPieMapaPAGINAR', component: PrimerSpseudoPieMapaPAGINA}, // Ruta principal
    {path: 'PrimerPiePaginaR', component: PrimerPiePagina}, // Ruta principal*/
];
