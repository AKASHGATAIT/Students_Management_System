import { Component } from '@angular/core';
import {FormBuilder,FormGroup,Validators,ReactiveFormsModule} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AddNewUserService } from '../../core/services/create-new-user-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-new-user-creation',
  standalone: true,
  imports: [
    RouterLink,
    MatInputModule,
    ReactiveFormsModule,
    MatIconModule
  ],
  templateUrl: './new-user-creation.html',
  styleUrl: './new-user-creation.css',
})
export class NewUserCreation {
  newUserForm: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    private newregister: AddNewUserService,
    private router: Router
  ) {

    this.newUserForm = this.formBuilder.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      mobileNumber: ['', [Validators.required,Validators.pattern(/^[0-9]{10,15}$/)]]
    });
  }

  loginstudent(): void {
    if (this.newUserForm.invalid) {
      this.newUserForm.markAllAsTouched();
      return;
    }

    const dataToSave = this.newUserForm.value;
    // console.log('The new user data are:', dataToSave);
    this.newregister.addNewStudent(dataToSave).subscribe({
      next: (response) => {
        Swal.fire('Yeah!',response.message,'success'
        ).then(() => {
          this.newUserForm.reset();
          this.router.navigate(['/']);
        });

      },
      error: (error) => {
        console.error('Registration failed:', error);
        Swal.fire('Registration Failed!',error.error?.message || 'Student registration failed.','error'
        );
      }
    });
  }
}
