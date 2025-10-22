import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Booking, EventModel } from 'src/models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = `${environment.apiUrl}/Bookings`;

  constructor(private http: HttpClient) {}

  // ✅ Get bookings for logged-in user
  getBookingHistory(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/User`);
  }

  // ✅ Book an event
  bookEvent(data: { eventId: number; quantity: number }): Observable<any> {
    return this.http.post(`${this.apiUrl}`, data);
  }
}