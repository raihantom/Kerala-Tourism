import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { tap } from 'rxjs/operators';
import { DestinationDataService,Destination } from '../../services/destination-data.service';
import { WishlistService } from '../../services/wishlist.service';
import { NotificationService } from '../../services/notification.service';
import { WeatherData, WeatherService } from '../../services/weather.service';
@Component({
  selector: 'app-destination-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './destination-detail.component.html',
  styleUrls: []
})
export class DestinationDetailComponent {
  // This property will hold the stream of data for the destination.
  destination$: Observable<Destination | undefined>;
  weather$: Observable<WeatherData> | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private destinationService: DestinationDataService
    ,private wishlistService: WishlistService
    ,private notificationService: NotificationService
    ,private weatherService: WeatherService
  ) {
    // When the component loads, we listen to the URL for the 'id' parameter.
    this.destination$ = this.route.paramMap.pipe(
      // We use switchMap to take that id and call our data service.
      switchMap(params => {
        const id = params.get('id')!; // e.g., 'munnar'
        return this.destinationService.getDestinationById(id);
      }),
      tap(destination => {
        if (destination && destination.lat && destination.lon) {
          this.weather$ = this.weatherService.getWeatherByCoords(destination.lat, destination.lon);
        }
      })
    );
  }
   addToWishlist(destination: Destination): void {
    // Check if user exists in local storage
    const userIsLoggedIn = !!localStorage.getItem('tourizio-user');

    if (userIsLoggedIn) {
      this.wishlistService.addToWishlist(destination);
      this.notificationService.show(`${destination.name} added to wishlist!`);
    } else {
      this.notificationService.show('Please log in to add items to your wishlist.');
      this.router.navigate(['/login']);
    }
  }
  isInWishlist(destinationId: string): boolean {
    return this.wishlistService.isInWishlist(destinationId);
  }
}

