import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserInteractionService {

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  // Send Booking Data to Backend
  saveBooking(bookingData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/bookings`, bookingData);
  }

  // Send Grievance Data to Backend
  submitGrievance(grievanceData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/grievances`, grievanceData);
  }
}