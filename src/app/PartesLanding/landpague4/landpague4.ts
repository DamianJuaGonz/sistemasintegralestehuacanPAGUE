import { Component, HostListener } from '@angular/core';

//import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-landpague4',
  imports: [CommonModule],
  templateUrl: './landpague4.html',
  styleUrl: './landpague4.css',
})
export class Landpague4 {

  
// IMÁGENES DEL VISUALIZADOR
  imagenes = [
    {
      src: 'asets/img/imgSIT3.webp',
      alt: 'Cámaras de seguridad'
    },
    {
      src: 'asets/img/imgSIT4.webp',
      alt: 'Control de acceso'
    }
  ];

  // ESTADO DEL VISUALIZADOR
  visualizadorAbierto = false;

  // IMAGEN ACTUAL
  imagenActual = 0;

  // ABRIR VISUALIZADOR
  abrirVisualizador(indice: number): void {
    this.imagenActual = indice;
    this.visualizadorAbierto = true;
    document.body.style.overflow = 'hidden';
  }

  // CERRAR VISUALIZADOR
  cerrarVisualizador(): void {
    this.visualizadorAbierto = false;
    document.body.style.overflow = '';
  }

  // IMAGEN ANTERIOR
  imagenAnterior(event?: Event): void {
    event?.stopPropagation();

    this.imagenActual =
      (this.imagenActual - 1 + this.imagenes.length)
      % this.imagenes.length;
  }

  // IMAGEN SIGUIENTE
  imagenSiguiente(event?: Event): void {
    event?.stopPropagation();

    this.imagenActual =
      (this.imagenActual + 1) % this.imagenes.length;
  }

  // NAVEGACIÓN CON TECLADO
  @HostListener('document:keydown', ['$event'])
  manejarTeclado(event: KeyboardEvent): void {

    if (!this.visualizadorAbierto) return;

    if (event.key === 'Escape') {
      this.cerrarVisualizador();
    }

    if (event.key === 'ArrowRight') {
      this.imagenSiguiente();
    }

    if (event.key === 'ArrowLeft') {
      this.imagenAnterior();
    }
  }

}