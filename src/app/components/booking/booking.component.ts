import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { Destination, DestinationDataService } from '../../services/destination-data.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

// This declares the global jsPDF object so TypeScript knows about it.
// It's available because we added the script tag in index.html.
declare const jspdf: any;

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './booking.component.html',
  styleUrls: []
})
export class BookingComponent implements OnInit, OnDestroy {
  bookingForm!: FormGroup;
  destinations$!: Observable<Destination[]>;
  submitted = false;
  bookingSuccess = false;
  
  // Data for packages, coupons, and pricing
  packages = [
    { name: 'Premium', price: 7500, description: 'Comfortable 3-star hotel stay.' },
    { name: 'Platinum', price: 10000, description: 'Elegant 4-star hotel/resort experience.' },
    { name: 'Signature', price: 20000, description: 'Ultimate luxury resort stay.' }
  ];
  coupons = [
    { code: 'FIRST50', discount: 0.50 }, // 50%
    { code: 'BANK15', discount: 0.15 }  // 15%
  ];
  
  // Properties to hold calculated prices
  totalPrice = 0;
  discountApplied = 0;
  finalPrice = 0;
  private formValueChanges?: Subscription;
  
  constructor(
    private formBuilder: FormBuilder,
    private destinationService: DestinationDataService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.destinations$ = this.destinationService.getDestinations();

    this.bookingForm = this.formBuilder.group({
      destination: ['', Validators.required],
      tourDate: ['', Validators.required],
      numberOfPeople: [1, [Validators.required, Validators.min(1)]],
      selectedPackage: [this.packages[0].price, Validators.required], // Default to Premium
      couponCode: [''],
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });

    this.handleAutoFill();
    this.subscribeToFormChanges();
  }

  ngOnDestroy(): void {
    this.formValueChanges?.unsubscribe();
  }

  // Auto-fills the destination if an 'id' is present in the URL
  private handleAutoFill(): void {
    const destinationId = this.route.snapshot.paramMap.get('id');
    if (destinationId) {
      this.bookingForm.patchValue({ destination: destinationId });
      this.bookingForm.controls['destination'].disable();
    }
  }

  // Subscribes to form changes to calculate the price in real-time
  private subscribeToFormChanges(): void {
    this.formValueChanges = this.bookingForm.valueChanges.subscribe(values => {
      const { numberOfPeople, selectedPackage, couponCode } = values;
      const basePrice = Number(selectedPackage) || 0;
      this.totalPrice = (numberOfPeople || 1) * basePrice;
      
      const coupon = this.coupons.find(c => c.code.toUpperCase() === (couponCode || '').toUpperCase());
      this.discountApplied = coupon ? this.totalPrice * coupon.discount : 0;
      
      this.finalPrice = this.totalPrice - this.discountApplied;
    });
  }

  // Convenience getter for easy access to form fields in the template
  get f() { return this.bookingForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    this.bookingForm.controls['destination'].enable(); // Re-enable to include in form value
    
    if (this.bookingForm.invalid) {
      // If the destination was pre-filled, disable it again after the failed check
      if (this.route.snapshot.paramMap.get('id')) {
        this.bookingForm.controls['destination'].disable();
      }
      return;
    }
    
    console.log('Final Booking Submitted:', { ...this.bookingForm.value, finalPrice: this.finalPrice });
    this.bookingSuccess = true;
    this.ngOnDestroy(); // Unsubscribe from listeners on success
  }

  // Generates and triggers the download of the booking confirmation PDF
  generatePDF(): void {
    const { jsPDF } = jspdf;
    const doc = new jsPDF();
    const formValue = this.bookingForm.value;
    const selectedPackageInfo = this.packages.find(p => p.price === Number(formValue.selectedPackage));

    doc.setFontSize(22);
    doc.text("Booking Confirmation - Tourizio", 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Booking ID: ${(Math.random() + 1).toString(36).substring(7).toUpperCase()}`, 20, 30);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 30);
    
    doc.line(20, 35, 190, 35); // Horizontal line

    doc.setFontSize(14);
    doc.text("Tour Details", 20, 45);
    doc.setFontSize(12);
    doc.text(`Destination: ${formValue.destination.toUpperCase()}`, 20, 55);
    doc.text(`Tour Date: ${formValue.tourDate}`, 20, 62);
    doc.text(`Number of Guests: ${formValue.numberOfPeople}`, 20, 69);
    doc.text(`Package: ${selectedPackageInfo?.name}`, 20, 76);

    doc.setFontSize(14);
    doc.text("Guest Information", 20, 90);
    doc.setFontSize(12);
    doc.text(`Full Name: ${formValue.fullName}`, 20, 100);
    doc.text(`Email: ${formValue.email}`, 20, 107);
    doc.text(`Phone: ${formValue.phone}`, 20, 114);

    doc.line(20, 125, 190, 125); // Horizontal line
    
    doc.setFontSize(14);
    doc.text("Payment Summary", 120, 135);
    doc.setFontSize(12);
    doc.text(`Total Price: INR ${this.totalPrice.toFixed(2)}`, 120, 145);
    doc.text(`Discount: - INR ${this.discountApplied.toFixed(2)}`, 120, 152);
    doc.setFont("helvetica", "bold");
    doc.text(`Final Amount Paid: INR ${this.finalPrice.toFixed(2)}`, 120, 162);
    doc.setFont("helvetica", "normal");

    doc.save(`Tourizio_Booking_${formValue.fullName.replace(/\s/g, '')}.pdf`);
  }
}
