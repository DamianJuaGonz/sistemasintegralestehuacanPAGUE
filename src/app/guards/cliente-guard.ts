import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';

import { ClienteAuth } from '../services/cliente-auth';
import { Router } from '@angular/router';

export const clienteGuard: CanActivateFn = (route, state) => {
  const auth   = inject(ClienteAuth);
  const router = inject(Router);

  // 🔧 MODO PRUEBAS: solo revisa token local (no llama al server)
  if (auth.isLoggedIn()) return true;
  router.navigate(['/cliente/login']);
  return false;
};
