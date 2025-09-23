import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Destination {
  id: string;
  name: string;
  lat: number;
  lon: number;
  category: string;
  imageUrl: string;
  description: string;
  bestTimeToVisit: string;
  activities: string[];
  gallery: string[];
}

@Injectable({
  providedIn: 'root'
})
export class DestinationDataService {

  private dataUrl = 'assets/data/kerala-destinations-details.json';

  constructor(private http: HttpClient) { }

  getDestinations(): Observable<any[]> {                 
    return this.http.get<any[]>(this.dataUrl);
  }

  getDestinationById(id: string): Observable<any | undefined> {                   
    return this.getDestinations().pipe(
      map(destinations => destinations.find(dest => dest.id === id))
    );
  }
}