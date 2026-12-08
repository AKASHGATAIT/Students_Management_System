import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { RouterLink, Router } from '@angular/router';
import { AuthService, LoginResponse } from '../../core/services/auth.service';

@Component({
  selector: 'app-student-login',
  standalone: true,
  imports: [
    MatInputModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './student-login.html',
  styleUrl: './student-login.css',
})

export class StudentLogin {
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
  loginstudent() {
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

    this.authService.login(loginData).subscribe({
      next: (response: LoginResponse) => {
        this.authService.saveLoginData(response);
        const role = response.role.toLowerCase();
        if (role === 'student') {
          this.router.navigate(['/student-dashboard']);
        }
        else {
          this.authService.logout();
          this.errorMessage = 'Invalid user role.';
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Invalid email or password.';
        this.isLoading = false;
      }
    });
  }
}
