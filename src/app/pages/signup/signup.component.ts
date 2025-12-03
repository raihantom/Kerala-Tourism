import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; // ✅ Required for routing
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  // ✅ Import RouterModule so the "Sign In" link works
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.component.html'
})
export class SignupComponent {
  signupForm: FormGroup;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Define the form structure with validators
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      // Call API Signup
      this.authService.signup(this.signupForm.value).subscribe({
        next: (response) => {
          console.log('Signup Success:', response);
          this.loading = false;
          
          // ✅ Navigate to Home immediately after signup
          // (The AuthService handles storing the token/user automatically)
          this.router.navigate(['/']); 
        },
        error: (err) => {
          console.error('Signup Error:', err);
          this.loading = false;
          
          // Display specific error from backend (e.g., "Email already exists")
          this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
        }
      });
    } else {
      this.signupForm.markAllAsTouched(); // Trigger validation errors in UI
    }
  }
}