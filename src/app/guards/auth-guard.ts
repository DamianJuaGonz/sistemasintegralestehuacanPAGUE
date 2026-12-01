import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
 
import { catchError, map, of } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const auth2   = inject(Auth);
  const router = inject(Router);

  // 🔧 PRUEBAS: solo verifica token local, no llama al servidor
  if (auth2.isLoggedIn()) return true;

  router.navigate(['/login']);
  return false;
 
  // Valida el token contra el servidor
/*
  return auth2.perfil().pipe(
    map(() => true),
    catchError(() => {
      auth2.logout();
      router.navigate(['/login']);
      return of(false);
    })
  ); 
*/
};