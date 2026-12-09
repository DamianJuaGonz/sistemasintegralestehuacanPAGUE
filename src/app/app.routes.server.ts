import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
 
  
    
 // Páginas públicas
  {
    path: '',
    renderMode: RenderMode.Prerender
  },

  // Páginas privadas y dinámicas del cliente
  {
    path: 'cliente/solicitudes',
    renderMode: RenderMode.Client
  },
  {
    path: 'cliente/respuesta/:id',
    renderMode: RenderMode.Client
  },
  {
    path: 'cliente/registro',
    renderMode: RenderMode.Client
  },
  {
    path: 'cliente/login',
    renderMode: RenderMode.Client
  },
  {
    path: 'cliente/configuracion',
    renderMode: RenderMode.Client
  },
  {
    path: 'cliente/perfil',
    renderMode: RenderMode.Client
  },

  // Panel administrativo
  {
    path: 'dashboard',
    renderMode: RenderMode.Client
  },
  {
    path: 'dashboard/respuestas',
    renderMode: RenderMode.Client
  },
  {
    path: 'dashboard/ordenes',
    renderMode: RenderMode.Client
  },
  {
    path: 'login-admin',
    renderMode: RenderMode.Client
  },

  // Rutas restantes
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];
