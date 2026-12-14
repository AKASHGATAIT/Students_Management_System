
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { AuthService } from '../../../core/services/auth.service';
import { Student } from '../../../shared/models/student';
import { Header } from '../../../layout/header/header';
import { Footer } from '../../../layout/footer/footer';
import { StudentService } from '../../../core/services/student-service';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditProfileDialog } from '../../students/edit-profile-dialog/edit-profile-dialog';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, Header, Footer, MatDialogModule],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.css'
})
export class StudentDashboard implements OnInit {

  username = '';
  student: Student | null = null;

  isLoading = true;
  errorMessage = '';

  // Dashboard navigation cards
  dashboardCards = [
    {
      title: 'Fee Structure & Payments',
      icon: '₹',
      route: '/fees',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900'
    },
    {
      title: 'Subjects & Electives',
      icon: '📚',
      route: '/subjects',
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900'
    },
    {
      title: 'Examination Results',
      icon: '📊',
      route: '/results',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900'
    },
    {
      title: 'Documents & Forms',
      icon: '📄',
      route: '/documents',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900'
    }
  ];

  constructor(
    private authService: AuthService,
    private router: Router,
    private studentService: StudentService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog
  ) {
    this.username = sessionStorage.getItem('username') || '';
  }

  ngOnInit(): void {
    this.loadStudentDetails();
  }

  // Load student profile from API
  loadStudentDetails(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.studentService.getMyProfile().subscribe({

      next: (data: Student) => {

        this.student = data;
        this.isLoading = false;

        this.cdr.detectChanges();
      },

      error: (error: HttpErrorResponse) => {

        console.error('Student API error:', error);

        this.student = null;
        this.isLoading = false;

        if (error.status === 401) {
          this.errorMessage = 'Please login again.';
        }
        else if (error.status === 403) {
          this.errorMessage = 'You are not authorized to access this profile.';
        }
        else if (error.status === 404) {
          this.errorMessage = 'Student profile not found.';
        }
        else {
          this.errorMessage = 'Unable to load student details.';
        }

        this.cdr.detectChanges();
      }
    });
  }

  // Logout
  logout(): void {

    this.authService.logout();

    this.router.navigate(['/']);
  }

  // Edit student profile
  editProfile(): void {

    if (!this.student) {
      return;
    }

    const dialogRef = this.dialog.open(EditProfileDialog, {

      width: '550px',
      maxWidth: '95vw',

      data: { ...this.student }

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.studentService.updateMyProfile(result).subscribe({

          next: (response) => {

            Swal.fire(
              'Success!',
              response.message,
              'success'
            );

            // Reload updated student details
            this.loadStudentDetails();
          },

          error: (error) => {

            console.error('Update failed:', error);

            Swal.fire(
              'Error!',
              'Unable to update your profile.',
              'error'
            );
          }
        });
      }
    });
  }

  // Navigate to another component
  openPage(page: string): void {
    this.router.navigate([page]);
  }
}
