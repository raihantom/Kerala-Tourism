import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; // ✅ Required for routing
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  // ✅ Import RouterModule so the "Sign Up" link works
  imports: [CommonModule, ReactiveFormsModule, RouterModule], 
  templateUrl: './login.component.html'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      // Call API Login
      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          console.log('Login Success:', response);
          this.loading = false;
          
          // Redirect to the page they were trying to visit, or Home
          const redirect = this.authService.redirectUrl ? this.authService.redirectUrl : '/';
          this.router.navigate([redirect]);
        },
        error: (err) => {
          console.error('Login Error:', err);
          this.loading = false;
          // Display error from backend (e.g. "User not found") or fallback
          this.errorMessage = err.error?.message || 'Invalid email or password. Please try again.';
        }
      });
    } else {
      this.loginForm.markAllAsTouched(); // Trigger validation errors in UI
    }
  }
}