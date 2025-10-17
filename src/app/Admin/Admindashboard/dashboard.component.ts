import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, Event } from '@angular/router';
import { EventService } from 'src/app/Services/event.service';
import { EventModel } from 'src/models';
import { Subject } from 'rxjs';
import { debounceTime, filter } from 'rxjs/operators';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: 'dashboard.component.html',
  styleUrls: ['dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  events: EventModel[] = [];
  filteredEvents: EventModel[] = [];
  loading = true;
  error = '';
  searchTerm$ = new Subject<string>();

  totalEvents = 0;
  upcomingEvents = 0;
  pastEvents = 0;
  isMainDashboard = true;

  constructor(public router: Router, private eventService: EventService) {}

  ngOnInit(): void {
    this.router.events.pipe(
      filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event) => {
      this.isMainDashboard = event.url === '/admin-dashboard';
    });

    this.loadEvents();
    this.searchTerm$.pipe(debounceTime(300)).subscribe(term => {
      this.applySearch(term);
    });
  }

  loadEvents() {
    this.loading = true;
    this.eventService.getAllAdminEvents().subscribe({
      next: (res) => {
        this.events = res || [];
        this.filteredEvents = [...this.events];
        this.calculateStats();
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load events.';
        this.loading = false;
      }
    });
  }

  calculateStats() {
    const now = new Date();
    this.totalEvents = this.events.length;
    this.upcomingEvents = this.events.filter(e => new Date(e.startDate) >= now).length;
    this.pastEvents = this.events.filter(e => new Date(e.endDate || e.startDate) < now).length;
  }

  applySearch(term: string) {
    if (!term) {
      this.filteredEvents = [...this.events];
      return;
    }
    const lower = term.toLowerCase();
    this.filteredEvents = this.events.filter(e =>
      e.title.toLowerCase().includes(lower) ||
      (e.description || '').toLowerCase().includes(lower)
    );
  }

  onSearchChange(value: string) {
    this.searchTerm$.next(value);
  }

  createEvent() {
    this.router.navigate(['/admin/event-create']);
  }

  editEvent(event: EventModel) {
    this.router.navigate(['/admin/event-edit', event.id]);
  }

  deleteEvent(event: EventModel) {
    if (!confirm(`Are you sure you want to delete "${event.title}"?`)) return;
    this.eventService.deleteAdminEvent(event.id).subscribe({
      next: () => this.loadEvents(),
      error: () => alert('Failed to delete event.')
    });
  }
}