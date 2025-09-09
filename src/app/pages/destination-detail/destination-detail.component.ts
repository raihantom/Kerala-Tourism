import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { DestinationDataService,Destination } from '../../services/destination-data.service';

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

  constructor(
    private route: ActivatedRoute,
    private destinationService: DestinationDataService
  ) {
    // When the component loads, we listen to the URL for the 'id' parameter.
    this.destination$ = this.route.paramMap.pipe(
      // We use switchMap to take that id and call our data service.
      switchMap(params => {
        const id = params.get('id')!; // e.g., 'munnar'
        return this.destinationService.getDestinationById(id);
      })
    );
  }
}

