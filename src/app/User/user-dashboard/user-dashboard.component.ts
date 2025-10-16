import { Component, OnInit } from '@angular/core';
import { EventService } from 'src/app/Services/event.service';
import { Event } from 'src/models';
import { Router } from '@angular/router';
import { Subject, Observable, of } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Component({

  selector: 'app-user-dashboard',

  templateUrl: './user-dashboard.component.html',

  styleUrls: ['./user-dashboard.component.css']

})

export class UserDashboardComponent implements OnInit {

  events$: Observable<Event[]> = of([]);

  allEvents: Event[] = [];

  searchTerm$ = new Subject<string>();

  // filters

  q = '';

  fromDate: string | null = null;

  toDate: string | null = null;

  minPrice: number | null = null;

  maxPrice: number | null = null;

  rating: number | null = null;

  selectedTypes: Set<string> = new Set();

  // UI states

  showPriceRange = false;

  priceRange = { min: 0, max: 5000 };

  eventTypeColors: Record<string, string> = {

    conference: '#ff6b6b',

    workshop: '#ffd166',

    webinar: '#06d6a0',

    meetup: '#4d96ff'

  };

  constructor(private es: EventService, private router: Router) {}

  ngOnInit(): void {

    // load events

    this.es.getMockEvents().subscribe(arr => {

      this.allEvents = arr;

      this.applyFilters();

    });

    this.searchTerm$.pipe(debounceTime(300)).subscribe(q => {

      this.q = q;

      this.applyFilters();

    });

  }

  onSearchChange(value: string) { this.searchTerm$.next(value); }

  toggleType(type: string) {

    if (this.selectedTypes.has(type)) this.selectedTypes.delete(type);

    else this.selectedTypes.add(type);

    this.applyFilters();

  }

  applyFilters() {

    let filtered = [...this.allEvents];

    if (this.q?.trim()) {

      const qLower = this.q.toLowerCase();

      filtered = filtered.filter(e => e.title.toLowerCase().includes(qLower) || (e.description || '').toLowerCase().includes(qLower));

    }

    if (this.fromDate) {

      filtered = filtered.filter(e => new Date(e.date) >= new Date(this.fromDate!));

    }

    if (this.toDate) {

      filtered = filtered.filter(e => new Date(e.date) <= new Date(this.toDate!));

    }

    if (this.minPrice != null) {

      filtered = filtered.filter(e => e.price >= (this.minPrice ?? 0));

    }

    if (this.maxPrice != null) {

      filtered = filtered.filter(e => e.price <= (this.maxPrice ?? Infinity));

    }

    if (this.rating != null) {

      filtered = filtered.filter(e => (e.rating ?? 0) >= this.rating!);

    }

    if (this.selectedTypes.size) {

      filtered = filtered.filter(e => this.selectedTypes.has(e.type));

    }

    this.events$ = of(filtered);

  }

  openEvent(e: Event) {

    this.router.navigate(['/event', e.id]);

  }

  goToBookingHistory() {

    this.router.navigate(['/booking-history']);

  }

  goCalendar() {

    this.router.navigate(['/calendar']);

  }

  onBookNow(eventId: any) {

    this.router.navigate(['/event', eventId]);

  }

  getEventTypeKeys(): string[] {

    return Object.keys(this.eventTypeColors);

  }

}
 