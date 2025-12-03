import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // DatePipe for formatting dates
import { AuthService } from '../../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.html',
})
export class ProfileComponent implements OnInit {
  user: any = null;
  bookings: any[] = [];
  loadingBookings: boolean = true;

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    // Subscribe to the current user stream
    this.authService.currentUser$.subscribe(user => {
      this.user = user;
      
      if (user) {
        // ✅ CRITICAL FIX: Robustly check for the ID
        // MongoDB uses '_id', but sometimes frontend uses 'id'
        const userId = user.id || user._id;

        if (userId) {
          console.log('Fetching bookings for User ID:', userId);
          this.fetchBookings(userId);
        } else {
          console.error('User object exists but has no ID:', user);
          this.loadingBookings = false;
        }
      } else {
        // Not logged in? Redirect to login
        this.router.navigate(['/login']);
      }
    });
  }

  fetchBookings(userId: string) {
    this.http.get<any[]>(`http://localhost:3000/api/users/${userId}/bookings`)
      .subscribe({
        next: (data) => {
          this.bookings = data;
          this.loadingBookings = false;
          console.log('Bookings loaded:', data);
        },
        error: (err) => {
          console.error('Error fetching bookings:', err);
          this.loadingBookings = false;
        }
      });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']); // Redirect to home after logout
  }
}