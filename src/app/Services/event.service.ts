
// src/app/services/event.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Event,Booking } from 'src/models';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment'; // ✅ use env config

@Injectable({

  providedIn: 'root'

})

export class EventService {
  deleteEvent(eventId: number) {
    throw new Error('Method not implemented.');
  }

  private base = `${environment.apiUrl}/api`; // 🔹 define apiUrl in environment.ts
  //private apiUrl = "api link";

  constructor(private http: HttpClient) {}

  // Get events with optional filters

  getEvents(filters?: {

    q?: string;

    from?: string;

    to?: string;

    minPrice?: number;

    maxPrice?: number;

    rating?: number;

    types?: string[];

  }): Observable<Event[]> {

    let params = new HttpParams();

    if (filters) {

      if (filters.q) params = params.set('q', filters.q);
      if (filters.from) params = params.set('from', filters.from);
      if (filters.to) params = params.set('to', filters.to);
      if (filters.minPrice != null) params = params.set('minPrice', String(filters.minPrice));
      if (filters.maxPrice != null) params = params.set('maxPrice', String(filters.maxPrice));
      if (filters.rating != null) params = params.set('rating', String(filters.rating));
      if (filters.types) params = params.set('types', filters.types.join(','));

    }

    return this.http.get<Event[]>(`${this.base}/events`, { params })

      .pipe(catchError(() => this.getMockEvents())); // fallback if API fails

  }

  // Get single event by ID

  getEventById(id: string): Observable<Event> {

    return this.http.get<Event>(`${this.base}/events/${id}`);

  }

  // Book an event

  bookEvent(eventId: string, payload: any): Observable<Booking> {

    return this.http.post<Booking>(`${this.base}/bookings`, { eventId, ...payload });

  }

  // Get booking history (userId optional)

  getBookingHistory(userId?: string): Observable<Booking[]> {

    return this.http.get<Booking[]>(`${this.base}/bookings`, {

      params: userId ? new HttpParams().set('userId', userId) : undefined

    });

  }

  // Calendar view (filter by date range)

  getCalendarEvents(from?: string, to?: string): Observable<Event[]> {

    let params = new HttpParams();

    if (from) params = params.set('from', from);

    if (to) params = params.set('to', to);

    return this.http.get<Event[]>(`${this.base}/events/calendar`, { params });

  }

  // --- Mock events (fallback when backend is not ready) ---

  public getMockEvents(): Observable<Event[]> {
  const now = new Date();

  const mock: Event[] = [
    {
      id: '1',
      title: 'Angular Conf',
      description: 'A conference about Angular best practices and new features.',
      date: new Date(now.getTime() + 86400000).toISOString(),
      day: 'Friday',
      price: 1999,
      rating: 4.5,
      type: 'conference',
      imageUrl: 'https://picsum.photos/seed/1/600/300'
    },
    {
      id: '2',
      title: 'React Workshop',
      description: 'Hands-on workshop for React beginners and intermediates.',
      date: new Date(now.getTime() + 3 * 86400000).toISOString(),
      day: 'Sunday',
      price: 999,
      rating: 4.2,
      type: 'workshop',
      imageUrl: 'https://picsum.photos/seed/2/600/300'
    },
    {
      id: '3',
      title: 'Data Webinar',
      description: 'Webinar on data analytics and visualization tools.',
      date: new Date(now.getTime() + 7 * 86400000).toISOString(),
      day: 'Thursday',
      price: 0,
      rating: 4.0,
      type: 'webinar',
      imageUrl: 'https://picsum.photos/seed/3/600/300'
    }
  ];

  return of(mock);
}
}
