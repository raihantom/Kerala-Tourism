import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

  private apiUrl = 'http://localhost:3000/api/destinations';

  constructor(private http: HttpClient) { }

  getDestinations(): Observable<Destination[]> {                 
    return this.http.get<Destination[]>(this.apiUrl);
  }

  getDestinationById(id: string): Observable<Destination> {
    return this.http.get<Destination>(`${this.apiUrl}/${id}`);
  }
}