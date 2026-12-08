import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredRole = route.data['role'] as string;

  if (!authService.isLoggedIn()) {
    router.navigate(['/student-login']);
    return false;
  }

  const userRole = authService.getRole();
  if (userRole?.toLowerCase() === requiredRole.toLowerCase()) {
    return true;
  }

  if (userRole?.toLowerCase() === 'student') {
    router.navigate(['/student-dashboard']);
  }
  else if (userRole?.toLowerCase() === 'admin') {
    router.navigate(['/admin-dashboard']);
  }
  else {
    authService.logout();
    router.navigate(['/student-login']);
  }
  return false;
};
