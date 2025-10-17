import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { EventModel } from 'src/models';
import { Booking } from 'src/models';

@Injectable({

  providedIn: 'root'

})

export class EventService {

  private baseUserUrl = 'https://localhost:7037/api/Events';

  private baseAdminUrl = 'https://localhost:7037/api/admin/events';

  private bookingUrl = 'https://localhost:7037/api/Bookings';

  constructor(private http: HttpClient) {}

  // -------------------------------

  // 🧍 USER-SIDE API CALLS

  // -------------------------------

  /** Get all published events (for user dashboard & calendar) */

  getAllEvents(): Observable<EventModel[]> {

    return this.http.get<EventModel[]>(this.baseUserUrl);

  }

  /** Get event by ID (for event detail page) */

  getEventById(id: number): Observable<EventModel> {

    return this.http.get<EventModel>(`${this.baseUserUrl}/${id}`);

  }

  /** Book an event (for booking button) */

  bookEvent(eventId: number, data: any): Observable<any> {

    return this.http.post(`${this.bookingUrl}`, {

      eventId: eventId,

      ...data

    });

  }

  /** Get logged-in user's bookings */

  getBookingHistory(): Observable<Booking[]> {

    return this.http.get<Booking[]>(`${this.bookingUrl}/me`);

  }

  // -------------------------------

  // 🧑‍💼 ADMIN-SIDE API CALLS

  // -------------------------------

  /** Get all events (admin) */

  getAllAdminEvents(): Observable<EventModel[]> {

    return this.http.get<EventModel[]>(this.baseAdminUrl);

  }

  /** Create event (admin) */

  createAdminEvent(event: EventModel): Observable<EventModel> {

    return this.http.post<EventModel>(this.baseAdminUrl, event);

  }

  /** Update event (admin) */

  updateAdminEvent(id: number, event: EventModel): Observable<EventModel> {

    return this.http.put<EventModel>(`${this.baseAdminUrl}/${id}`, event);

  }

  /** Delete event (admin) */

  deleteAdminEvent(id: number): Observable<any> {

    return this.http.delete(`${this.baseAdminUrl}/${id}`);

  }

}
 