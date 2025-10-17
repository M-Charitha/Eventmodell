import { Component, OnInit } from '@angular/core';
import { EventService } from 'src/app/Services/event.service';
import { EventModel } from 'src/models';

@Component({
  selector: 'app-upcoming-events',
  templateUrl: './upcoming-events.component.html',
  styleUrls: ['./upcoming-events.component.css']
})
export class UpcomingEventsComponent implements OnInit {
  upcomingEvents: EventModel[] = [];
  loading = true;
  error = '';

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.eventService.getAllAdminEvents().subscribe({
      next: (res) => {
        const now = new Date();
        this.upcomingEvents = (res || []).filter(e => new Date(e.startDate) >= now);
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load upcoming events.';
        this.loading = false;
      }
    });
  }
}