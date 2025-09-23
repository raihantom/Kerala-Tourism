import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  currentUser$: Observable<User | null>;
  isMobileMenuOpen = false;
  isUserDropdownOpen = false;

  constructor(private authService: AuthService) {
    // In the constructor, we subscribe to the currentUser$ observable from our AuthService.
    this.currentUser$ = this.authService.currentUser$;
  }
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  toggleUserDropdown(): void {
    this.isUserDropdownOpen = !this.isUserDropdownOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
  logout(): void {
    this.isUserDropdownOpen = false; // Close the user dropdown
    this.closeMobileMenu(); // Ensure the mobile menu is closed
    this.authService.logout();
  }
}