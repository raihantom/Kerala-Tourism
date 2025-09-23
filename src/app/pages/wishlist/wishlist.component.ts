import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { WishlistService } from '../../services/wishlist.service';
import { Destination } from '../../services/destination-data.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrls: []
})
export class WishlistComponent {
  wishlist$: Observable<Destination[]>;

  constructor(private wishlistService: WishlistService) {
    this.wishlist$ = this.wishlistService.wishlist$;
  }

  removeFromWishlist(destinationId: string): void {
    this.wishlistService.removeFromWishlist(destinationId);
  }
}
