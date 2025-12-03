import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserInteractionService } from '../../services/user-interaction';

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

  constructor(private formBuilder: FormBuilder,
    private interactionService: UserInteractionService
  ) { }

  ngOnInit(): void {
    this.contactForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['General Enquiry', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() { return this.contactForm.controls; }

  onSubmit() {
    if (this.contactForm.valid) {
      
      this.interactionService.submitGrievance(this.contactForm.value).subscribe({
        next: (res) => {
          alert('Thank you! Your feedback has been recorded in our database.');
          this.contactForm.reset(); // Clear the form
        },
        error: (err) => {
          console.error(err);
          alert('Failed to send message.');
        }
      });

    }
  }
}