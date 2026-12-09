import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {  inject, signal } from '@angular/core';
import { ClienteAuth, Solicitud } from '../../services/cliente-auth';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-solicitudes-cliente',
  imports: [FormsModule,RouterLink],
  templateUrl: './solicitudes-cliente.html',
  styleUrl: './solicitudes-cliente.css',
})
export class SolicitudesCliente 
{
  private auth = inject(ClienteAuth);

  lista = signal<Solicitud[]>([]);
  msg   = signal('');
  nueva: Partial<Solicitud> = {
    ubicacion_sucursal: '', direccion: '', area_equipo: '',
    responsable_sitio: '', telefono_contacto: '', descripcion_problema: ''
  };

  constructor() { this.cargar();


   }

  cargar(): void {

    
    //alert(""+localStorage.getItem('cli_token')+" : "+this.auth.getUser());



    this.auth.listarSolicitudes().subscribe({
      next: (r) => this.lista.set(r.solicitudes),
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }

  enviar(): void {
    this.msg.set('');
    this.auth.crearSolicitud(this.nueva).subscribe({
      next: () => {
        this.msg.set('Solicitud enviada ✓');
        this.nueva = { ubicacion_sucursal:'', direccion:'', area_equipo:'',
                       responsable_sitio:'', telefono_contacto:'', descripcion_problema:'' };
        this.cargar();
      },
      error: (e) => this.msg.set('Error: ' + (e?.error?.error ?? 'desconocido')),
    });
  }
}
