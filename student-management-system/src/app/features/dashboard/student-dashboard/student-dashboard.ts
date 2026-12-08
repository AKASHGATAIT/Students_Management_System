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

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }


  editProfile(): void {
    console.log('Edit button clicked');
    if (!this.student) {
      console.log('Student data is not available');
      return;
    }

    const dialogRef = this.dialog.open(EditProfileDialog, {
      width: '550px',
      maxWidth: '95vw',
      data: { ...this.student }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
      if (result) {
        console.log('Calling update API...');
        this.studentService.updateMyProfile(result).subscribe({
          next: (response) => {
            Swal.fire('Yeah!', response.message, 'success'
            ).then(() => {
              // this.newUserForm.reset();
            });
          },

          error: (error) => {
            console.error('Update failed:', error);
          }
        });
      } else {
        console.log('Dialog cancelled');
      }
    });
  }
  openPage(page: string): void {
    console.log('Selected page:', page);
  }
}
