import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { KERALA_DESTINATIONS, Destination } from '../../kerala-destinations';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './destinations.component.html',
  styleUrls: []
})
export class DestinationsComponent implements OnInit {
  allDestinations: Destination[] = KERALA_DESTINATIONS;
  filteredDestinations: Destination[] = [];
  categories: string[] = [];
  selectedCategory: string = 'All';

  constructor() { }

  ngOnInit(): void {
    this.categories = ['All', ...new Set(this.allDestinations.map(d => d.category))];
    this.filterByCategory('All');
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredDestinations = this.allDestinations;
    } else {
      this.filteredDestinations = this.allDestinations.filter(dest => dest.category === category);
    }
  }
}