import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { SignupComponent } from "../signup/signup.component";
import { ForgotPasswordComponent } from "../forgot-password/forgot-password.component";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule ,ReactiveFormsModule, SignupComponent, ForgotPasswordComponent],
  templateUrl: './login.component.html',
  styleUrls: []
})
export class LoginComponent { 
  currentView: 'login' | 'signup' | 'forgot' = 'login';

  loginForm: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      emailOrPhone: ['', [Validators.required]],
      password: ['', Validators.required]
    });
  }

  
  setView(view: 'login' | 'signup' | 'forgot') {                // to switch between views
    this.currentView = view;
  }

  onLoginSubmit() {
    if (this.loginForm.valid) {
      console.log('Login form submitted:', this.loginForm.value);
    }
  }
}

