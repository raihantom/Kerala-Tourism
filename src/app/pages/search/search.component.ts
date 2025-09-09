import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { KERALA_DESTINATIONS, Destination } from '../../kerala-destinations';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './search.component.html',
  styleUrls: []
})
export class SearchComponent implements OnInit {
  allDestinations: Destination[] = KERALA_DESTINATIONS;
  filteredDestinations: Destination[] = [];
  
  searchTerm: string = '';
  selectedCategory: string = 'All';
  
  categories: string[] = ['All', ...Array.from(new Set(KERALA_DESTINATIONS.map(d => d.category)))];

  ngOnInit(): void {
    this.applyFilters();
  }

  
  applyFilters(): void {                                            // This function is called whenever the search term or category changes
    let results = this.allDestinations;

    
    if (this.searchTerm.trim() !== '') {                                      // Filter by search (case-insensitive)
      results = results.filter(destination =>
        destination.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    
    if (this.selectedCategory !== 'All') {                           // Filter by category        
      results = results.filter(destination =>
        destination.category === this.selectedCategory
      );
    }

    this.filteredDestinations = results;
  }

  
  onSearchChange(event: Event): void {                                          // Event handler for the search input
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.applyFilters();
  }


  onCategoryChange(event: Event): void {                                    // Event handler for the category select            
    this.selectedCategory = (event.target as HTMLSelectElement).value;
    this.applyFilters();
  }
}

