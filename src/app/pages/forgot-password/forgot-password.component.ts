import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
})
export class ForgotPasswordComponent {
  @Output() viewChange = new EventEmitter<string>();
  otpSent = false;

  forgotForm: any;
  otpForm: any;

  constructor(private fb: FormBuilder) {
    this.forgotForm = this.fb.group({
      emailOrPhone: ['', Validators.required],
    });

    this.otpForm = this.fb.group({
      otp: ['', Validators.required],
    });
  }

  onSendOtp() {
    if (this.forgotForm.valid) {
      console.log('Sending OTP to:', this.forgotForm.value.emailOrPhone);
      this.otpSent = true; // Simulate OTP being sent
    }
  }

  onVerifyOtp() {
    if (this.otpForm.valid) {
      console.log('Verifying OTP:', this.otpForm.value.otp);
      alert('Password reset successful! You can now log in.');         // Handle OTP verification
      this.viewChange.emit('login');
    }
  }

  switchToLogin() {
    this.viewChange.emit('login');
  }
}
