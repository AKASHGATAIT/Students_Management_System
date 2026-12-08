import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';


@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  username = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.username = sessionStorage.getItem('username') || 'Admin';
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/student-login']);
  }
}