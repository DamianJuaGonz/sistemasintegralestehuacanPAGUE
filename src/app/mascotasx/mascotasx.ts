import { Component, OnInit } from '@angular/core';
import { Mascota } from '../mascota'; 
import { Mascotas } from '../mascotas';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mascotasx',
  imports: [CommonModule, FormsModule],
  templateUrl: './mascotasx.html',
  styleUrl: './mascotasx.css',
})
export class Mascotasx 
implements OnInit {
  mascotas: Mascota[] = [];
  mascota: Mascota = new Mascota('', '', undefined, undefined);
  idBuscar: number | null = null;
  mascotaEncontrada: Mascota | null = null;
  modoEdicion = false;

  constructor(private mascotasService: Mascotas) {}

  ngOnInit(): void {
    this.cargarMascotas();
  }

  cargarMascotas() {
    this.mascotasService.getMascotas().subscribe((data: any) => {
      this.mascotas = data;
    });
  }

  buscarPorId() {
    if (this.idBuscar == null) return;
    this.mascotasService.getMascota(this.idBuscar).subscribe((data: any) => {
      this.mascotaEncontrada = data;
    });
  }

  guardar() {
    if (this.modoEdicion) {
      this.mascotasService.updateMascota(this.mascota).subscribe(() => {
        this.resetFormulario();
        this.cargarMascotas();
      });
    } else {
      this.mascotasService.addMascota(this.mascota).subscribe(() => {
        this.resetFormulario();
        this.cargarMascotas();
      });
    }
  }

  editar(m: Mascota) {
    // Copia para no modificar la fila de la tabla directamente
    this.mascota = new Mascota(m.nombre, m.raza, m.edad, m.id);
    this.modoEdicion = true;
  }

  eliminar(m: Mascota) {
    if (!confirm(`¿Eliminar a ${m.nombre}?`)) return;
    this.mascotasService.deleteMascota(m).subscribe(() => {
      this.cargarMascotas();
    });
  }

  resetFormulario() {
    this.mascota = new Mascota('', '', undefined, undefined);
    this.modoEdicion = false;
  }
}