import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMessage:string='';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router)
  {
    this.loginForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required
        ]
      ]
    });
  }

 login()
{
  if(this.loginForm.invalid)
  {
    return;
  }

  this.errorMessage = '';

  this.authService
    .login(this.loginForm.value)
    .subscribe({
      next: () =>
      {
        this.router.navigate(['/students']);
      },

      error: (err) =>
      {
        this.errorMessage =
          err.error?.message ||
          'Invalid Email or Password';

        console.log(err);
      }
    });
}
}