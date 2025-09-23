import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: []
})
export class LoginComponent implements OnInit {
  activeView: 'login' | 'signup' | 'forgot' = 'login';
  
  loginForm!: FormGroup;
  signupForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService 
  ) {}

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    this.signupForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get lf() { return this.loginForm.controls; }
  get sf() { return this.signupForm.controls; }

  onLoginSubmit(): void {
    this.submitted = true;
    if (this.loginForm.invalid) {
      return;
    }
    this.authService.login(this.lf['email'].value);
  }

  onSignupSubmit(): void {
    this.submitted = true;
    if (this.signupForm.invalid) {
      return;
    }
    this.authService.signup({
      fullName: this.sf['fullName'].value,
      email: this.sf['email'].value
    });
  }
  
  setView(view: 'login' | 'signup' | 'forgot'): void {
    this.activeView = view;
    this.submitted = false; 
  }
}

