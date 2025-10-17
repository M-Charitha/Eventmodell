// import { Component, OnInit } from '@angular/core';

// import { EventService } from 'src/app/Services/event.service';

// import { EventModel } from 'src/models';

// import { Router } from '@angular/router';

// import { Subject, Observable, of } from 'rxjs';

// import { debounceTime } from 'rxjs/operators';

// @Component({

//   selector: 'app-user-dashboard',

//   templateUrl: './user-dashboard.component.html',

//   styleUrls: ['./user-dashboard.component.css']

// })

// export class UserDashboardComponent implements OnInit {

//   events$: Observable<EventModel[]> = of([]);

//   allEvents: EventModel[] = [];

//   searchTerm$ = new Subject<string>();

//   // Filters

//   q = '';

//   fromDate: string | null = null;

//   toDate: string | null = null;

//   minPrice: number | null = null;

//   maxPrice: number | null = null;

//   rating: string = 'all';

//   selectedTypes: Set<string> = new Set();

//   // UI

//   showPriceRange = false;

//   priceRange = { min: 0, max: 5000 };

//   // Event type colors

//   eventTypeColors: Record<string, string> = {

//     conference: '#ff6b6b',

//     workshop: '#ffd166',

//     webinar: '#06d6a0',

//     meetup: '#4d96ff'

//   };

//   constructor(private es: EventService, private router: Router) {}

//   ngOnInit(): void {

//     // ✅ Load events

//     this.es.getAllEvents().subscribe({

//       next: (arr: EventModel[]) => {

//         this.allEvents = arr || [];

//         this.applyFilters();

//       },

//       error: (err: any) => {

//         console.error('Error loading events:', err);

//         this.allEvents = [];

//       }

//     });

//     // Debounced search

//     this.searchTerm$.pipe(debounceTime(300)).subscribe(q => {

//       this.q = q;

//       this.applyFilters();

//     });

//   }

//   onSearchChange(value: string) {

//     this.searchTerm$.next(value);

//   }

//   toggleType(type: string) {

//     if (this.selectedTypes.has(type)) this.selectedTypes.delete(type);

//     else this.selectedTypes.add(type);

//     this.applyFilters();

//   }

//   applyFilters() {

//     let filtered = [...this.allEvents];

//     if (this.q?.trim()) {

//       const qLower = this.q.toLowerCase();

//       filtered = filtered.filter(e =>

//         e.title.toLowerCase().includes(qLower) ||

//         (e.description || '').toLowerCase().includes(qLower)

//       );

//     }

//     if (this.fromDate) {

//       filtered = filtered.filter(e =>

//         new Date(e.startDate) >= new Date(this.fromDate!)

//       );

//     }

//     if (this.toDate) {

//       filtered = filtered.filter(e =>

//         new Date(e.endDate || e.startDate) <= new Date(this.toDate!)

//       );

//     }

//     if (this.minPrice != null) {

//       filtered = filtered.filter(e => (e.price ?? 0) >= this.minPrice!);

//     }

//     if (this.maxPrice != null) {

//       filtered = filtered.filter(e => (e.price ?? 0) <= this.maxPrice!);

//     }

//     if (this.selectedTypes.size) {

//       filtered = filtered.filter(e =>

//         this.selectedTypes.has((e.category || '').toLowerCase())

//       );

//     }

//     this.events$ = of(filtered);

//   }

//   openEvent(e: EventModel) {

//     this.router.navigate(['/event', e.id]);

//   }

//   goToBookingHistory() {

//     this.router.navigate(['/booking-history']);

//   }

//   goCalendar() {

//     this.router.navigate(['/calendar']);

//   }

//   onBookNow(eventId: any) {

//     this.router.navigate(['/event', eventId]);

//   }

//   getEventTypeKeys(): string[] {

//     return Object.keys(this.eventTypeColors);

//   }

// }
 


import { Component, OnInit } from '@angular/core';
import { EventService } from 'src/app/Services/event.service';
import { EventModel } from 'src/models';
import { Router } from '@angular/router';
import { Subject, Observable, of } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
 
@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
})
export class UserDashboardComponent implements OnInit {
onBookNow(arg0: string) {
throw new Error('Method not implemented.');
}
  events$: Observable<EventModel[]> = of([]);
  allEvents: EventModel[] = [];
  searchTerm$ = new Subject<string>();
 
  q = '';
  fromDate: string | null = null;
  toDate: string | null = null;
  minPrice: number | null = null;
  maxPrice: number | null = null;
  rating: string = 'all';
  selectedTypes: Set<string> = new Set();
 
  showPriceRange = false;
  priceRange = { min: 0, max: 5000 };
 
  eventTypeColors: Record<string, string> = {
    conference: '#ff6b6b',
    workshop: '#ffd166',
    webinar: '#06d6a0',
    meetup: '#4d96ff',
  };
 
  constructor(private es: EventService, private router: Router) {}
 
  ngOnInit(): void {
    this.es.getAllEvents().subscribe({
      next: (arr: EventModel[]) => {
        this.allEvents = arr || [];
        this.applyFilters();
      },
      error: (err: any) => {
        console.error('Error loading events:', err);
        this.allEvents = [];
      },
    });
 
    this.searchTerm$.pipe(debounceTime(300)).subscribe((q) => {
      this.q = q;
      this.applyFilters();
    });
  }
 
  onSearchChange(value: string) {
    this.searchTerm$.next(value);
  }
 
  toggleType(type: string) {
    if (this.selectedTypes.has(type)) this.selectedTypes.delete(type);
    else this.selectedTypes.add(type);
    this.applyFilters();
  }
 
  applyFilters() {
    let filtered = [...this.allEvents];
 
    if (this.q?.trim()) {
      const qLower = this.q.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.title.toLowerCase().includes(qLower) ||
          (e.description || '').toLowerCase().includes(qLower)
      );
    }
 
    if (this.fromDate) {
      filtered = filtered.filter(
        (e) => new Date(e.startDate) >= new Date(this.fromDate!)
      );
    }
 
    if (this.toDate) {
      filtered = filtered.filter(
        (e) => new Date(e.endDate || e.startDate) <= new Date(this.toDate!)
      );
    }
 
    if (this.minPrice != null)
      filtered = filtered.filter((e) => (e.price ?? 0) >= this.minPrice!);
    if (this.maxPrice != null)
      filtered = filtered.filter((e) => (e.price ?? 0) <= this.maxPrice!);
 
    if (this.selectedTypes.size)
      filtered = filtered.filter((e) =>
        this.selectedTypes.has((e.category || '').toLowerCase())
      );
 
    this.events$ = of(filtered);
  }
 
  // ✅ Navigation fixed
  openEvent(e: EventModel) {
    this.router.navigate(['/event', e.id]);
  }
 
  goToBookingHistory() {
    this.router.navigate(['/booking-history']);
  }
 
  goCalendar() {
    this.router.navigate(['/calendar']);
  }
 
  getEventTypeKeys(): string[] {
    return Object.keys(this.eventTypeColors);
  }
}

 