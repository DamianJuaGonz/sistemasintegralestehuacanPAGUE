import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import path from 'path';
import { LandinPage } from './landin-page/landin-page';
import { PrimerCabeceraPagina } from './primer-cabecera-pagina/primer-cabecera-pagina';
import { PrimerSpseudoPieMapaPAGINA } from './primer-spseudo-pie-mapa-pagina/primer-spseudo-pie-mapa-pagina';
import { PrimerPiePagina } from './primer-pie-pagina/primer-pie-pagina';

export const routes: Routes = [
    {path: '', component: LandinPage}, // Ruta principal
    /*{path: 'PrimerCabeceraPaginaR', component: PrimerCabeceraPagina}, // Ruta principal
    {path: 'PrimerSpseudoPieMapaPAGINAR', component: PrimerSpseudoPieMapaPAGINA}, // Ruta principal
    {path: 'PrimerPiePaginaR', component: PrimerPiePagina}, // Ruta principal*/
];
