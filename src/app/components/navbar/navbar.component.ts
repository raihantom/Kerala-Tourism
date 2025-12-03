import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService} from '../../services/auth.service';
import { Observable } from 'rxjs';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  user: any = null;
  isMobileMenuOpen = false;
  isUserDropdownOpen = false;

  constructor(public authService: AuthService) {} // ✅ FIX 2: Inject AuthService

  ngOnInit(): void {
    // ✅ FIX 3: Subscribe to the user state
    // This updates the navbar automatically when you login/logout
    this.authService.currentUser$.subscribe(userData => {
      this.user = userData;
    });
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