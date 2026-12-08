import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { AuthService, LoginResponse } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  imports: [
    MatInputModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css',
})
export class AdminLogin {
  loginForm: FormGroup;
  errorMessage = '';
  isLoading = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  loginAdmin() {
    this.errorMessage = '';
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const loginData = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password
    };
    console.log("the login data are", this.loginForm.value)

    this.authService.login(loginData).subscribe({
      next: (response: LoginResponse) => {
        this.authService.saveLoginData(response);
        const role = response.role.toLowerCase();
        if (role === 'admin') {
          this.router.navigate(['/admin-dashboard']);
        }
        else {
          this.authService.logout();
          this.errorMessage = 'Invalid user role.';
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Invalid email or password.';
        this.isLoading = false;
      }
    });
  }
}
