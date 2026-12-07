import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = () => {

  const auth = inject(Auth);
  const router = inject(Router);

  // Allow logged-in users to access the page
  if (auth.isLoggedIn()) {
    return true;
  }

  // Send logged-out users to login
  return router.createUrlTree(['/login']);
};