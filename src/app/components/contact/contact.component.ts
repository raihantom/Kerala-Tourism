import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ],
  templateUrl: './contact.component.html',
  styleUrls: []
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  submitted = false;
  messageSent = false;

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.contactForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['General Enquiry', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() { return this.contactForm.controls; }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    // Mock submission - in a real app, you would send this to a server
    console.log('Contact Form Submitted:', this.contactForm.value);
    this.messageSent = true;

    // Hide the success message after 5 seconds
    setTimeout(() => {
      this.messageSent = false;
      this.submitted = false;
      this.contactForm.reset({ subject: 'General Enquiry' });
    }, 5000);
  }
}