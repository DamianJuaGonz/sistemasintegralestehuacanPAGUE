
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
//import {  FondoCabeceraCHANGE } from './../../../public/asets/img';

@Component({
  selector: 'app-primer-cabecera-pagina',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './primer-cabecera-pagina.html',
  styleUrl: './primer-cabecera-pagina.css'
})
export class PrimerCabeceraPagina {

  // =====================================
  // MENÚ PRINCIPAL
  // =====================================

  menuItems = [
    {
      title: 'Sistemas integrales',
      path: '/'
    },
    {
      title: 'Instalaciones',
      path: '/',
      children: [
        { title: 'Cámaras de seguridad', path: '/videovigilancia' },
        { title: 'Videoporteros', path: '/control-acceso' },
        { title: 'Cable estructurado', path: '/redes' }
      ]
    },
    {
      title: 'Alarma',
      path: '/',
      children: [
        { title: 'Cercos eléctricos', path: '/videovigilancia' }
      ]
    },
    {
      title: 'Productos',
      path: '/unete'
    }
  ];

  // =====================================
  // MENÚ DE USUARIO
  // =====================================

  userMenuItems = [
    { title: 'Registrar cliente', path: '/registrar-cliente' },
    { title: 'Login Cliente', path: '/login-cliente' },
    { title: 'Login Admin', path: '/login-admin' }
  ];

  // Estados de los menús

  menuMovilAbierto = false;
  menuUsuarioAbierto = false;

  constructor(private router: Router) {}

  // =====================================
  // ABRIR / CERRAR MENÚS
  // =====================================

  toggleMenuMovil(): void {
    this.menuMovilAbierto = !this.menuMovilAbierto;

    if (this.menuMovilAbierto) {
      this.menuUsuarioAbierto = false;
    }
  }

  toggleMenuUsuario(): void {
    this.menuUsuarioAbierto = !this.menuUsuarioAbierto;

    if (this.menuUsuarioAbierto) {
      this.menuMovilAbierto = false;
    }
  }

  cerrarMenus(): void {
    this.menuMovilAbierto = false;
    this.menuUsuarioAbierto = false;
  }

  navegar(path: string): void {
    this.router.navigate([path]);
    this.cerrarMenus();
  }
}
