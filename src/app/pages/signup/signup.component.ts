import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.component.html',
})
export class SignupComponent {
  @Output() viewChange = new EventEmitter<string>();

  signupForm: any;

  constructor(private fb: FormBuilder) {
    this.signupForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSignupSubmit() {
    if (this.signupForm.valid) {
      console.log('Sign up form submitted:', this.signupForm.value);         // handle sign-up logic here
      this.viewChange.emit('login');
    }
  }

  switchToLogin() {
    this.viewChange.emit('login');
  }
}
