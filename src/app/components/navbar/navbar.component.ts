import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink , RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [ CommonModule ,RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent { open = false;
  isDropdownOpen = false;
  isMobileMenuOpen = false;
  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
  // Add this method to toggle the mobile menu
  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
 }
