import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private _notification = new BehaviorSubject<string | null>(null);
  readonly notification$ = this._notification.asObservable();

  show(message: string): void {
    this._notification.next(message);
    setTimeout(() => this._notification.next(null), 3000); 
  }
}
