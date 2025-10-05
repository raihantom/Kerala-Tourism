import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  fullName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  public redirectUrl: string | null = null;

  constructor(private router: Router) {
    const savedUser = localStorage.getItem('tourizio-user');             // check if a user is saved in localStorage
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.getValue();
  }

  
  signup(user: User): void {
    localStorage.setItem('tourizio-user', JSON.stringify(user));
    this.currentUserSubject.next(user);
    this.router.navigate(['/']); 
  }

  
  login(email: string): void {
    const savedUser = localStorage.getItem('tourizio-user');
    let user: User;
    if (savedUser && JSON.parse(savedUser).email === email) {
      user = JSON.parse(savedUser);
    } else {
      user = { fullName: 'Traveler', email: email };
    }
    
    localStorage.setItem('tourizio-user', JSON.stringify(user));
    this.currentUserSubject.next(user);
    this.router.navigate(['/']);
  }

  
  logout(): void {
    localStorage.removeItem('tourizio-user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']); 
  }
}
