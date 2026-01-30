import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../service/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth)
  const routeer = inject(Router);

  if (authService.isLoggin) {
    console.log("le guard est appelé");
    return true;
  } else {
    routeer.navigate(['/login']);
    return false;
  }
};
