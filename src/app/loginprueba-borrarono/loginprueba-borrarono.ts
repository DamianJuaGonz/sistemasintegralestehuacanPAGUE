 
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService } from '../services/usuarios-service';
import { Usuario,UsuarioCreate, UsuarioUpdate } from '../models/usuario.model';

@Component({
  selector: 'app-loginprueba-borrarono',
  imports: [CommonModule, FormsModule],
  templateUrl: './loginprueba-borrarono.html',
  styleUrl: './loginprueba-borrarono.css',
})
export class LoginpruebaBORRARONO implements OnInit {
  private usuariosService = inject(UsuariosService);

  usuarios: Usuario[] = [];
  form: UsuarioCreate = { nombre: '', email: '', password: '' };
  editandoId: number | null = null;
  errorMsg: string | null = null;

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => (this.usuarios = data),
      error: (err) => (this.errorMsg = err.error?.error ?? 'Error al cargar'),
    });
  }

  guardar() {
    this.errorMsg = null;
    if (this.editandoId === null) {
      this.usuariosService.addUsuario(this.form).subscribe({
        next: () => { this.reset(); this.cargar(); },
        error: (err) => (this.errorMsg = err.error?.error ?? 'Error al crear'),
      });
    } else {
      const payload: UsuarioUpdate = {
        id: this.editandoId,
        nombre: this.form.nombre,
        email: this.form.email,
        edad: this.form.edad,
        // solo enviamos password si el usuario escribió uno nuevo
        ...(this.form.password ? { password: this.form.password } : {}),
      };
      this.usuariosService.updateUsuario(payload).subscribe({
        next: () => { this.reset(); this.cargar(); },
        error: (err) => (this.errorMsg = err.error?.error ?? 'Error al actualizar'),
      });
    }
  }

  editar(u: Usuario) {
    this.editandoId = u.id!;
    this.form = { nombre: u.nombre, email: u.email, edad: u.edad, password: '' };
  }

  eliminar(u: Usuario) {
    if (!confirm(`¿Eliminar a ${u.nombre}?`)) return;
    this.usuariosService.deleteUsuario(u.id!).subscribe({
      next: () => this.cargar(),
      error: (err) => (this.errorMsg = err.error?.error ?? 'Error al eliminar'),
    });
  }

  reset() {
    this.form = { nombre: '', email: '', password: '' };
    this.editandoId = null;
    this.errorMsg = null;
  }
}
