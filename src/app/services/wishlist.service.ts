import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Destination } from './destination-data.service'; // Use the main Destination interface

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private readonly _wishlist = new BehaviorSubject<Destination[]>([]);
  readonly wishlist$ = this._wishlist.asObservable();

  constructor() {
    const savedWishlist = localStorage.getItem('tourizioWishlist');
    if (savedWishlist) {
      this._wishlist.next(JSON.parse(savedWishlist));
    }
  }

  private getWishlist(): Destination[] {
    return this._wishlist.getValue();
  }

  private saveWishlist(wishlist: Destination[]): void {
    this._wishlist.next(wishlist);
    localStorage.setItem('tourizioWishlist', JSON.stringify(wishlist));
  }

  addToWishlist(destination: Destination): void {
    const currentWishlist = this.getWishlist();
    if (!currentWishlist.some(item => item.id === destination.id)) {
      const updatedWishlist = [...currentWishlist, destination];
      this.saveWishlist(updatedWishlist);
    }
  }

  removeFromWishlist(destinationId: string): void {
    const currentWishlist = this.getWishlist();
    const updatedWishlist = currentWishlist.filter(item => item.id !== destinationId);
    this.saveWishlist(updatedWishlist);
  }

  isInWishlist(destinationId: string): boolean {
    return this.getWishlist().some(item => item.id === destinationId);
  }
}