export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  edad?: number;
  created_at?: string;
}

export interface UsuarioCreate {
  nombre: string;
  email: string;
  password: string;
  edad?: number;
}

export interface UsuarioUpdate {
  id: number;
  nombre?: string;
  email?: string;
  edad?: number;
  password?: string;
}