import { Component, OnInit } from '@angular/core';
import { EventService } from 'src/app/Services/event.service';
import { EventModel } from 'src/models';

@Component({
  selector: 'app-past-events',
  templateUrl: './past-events.component.html',
  styleUrls: ['./past-events.component.css']
})
export class PastEventsComponent implements OnInit {
  pastEvents: EventModel[] = [];
  loading = true;
  error = '';

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.eventService.getAllAdminEvents().subscribe({
      next: (res) => {
        const now = new Date();
        this.pastEvents = (res || []).filter(e => new Date(e.endDate || e.startDate) < now);
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load past events.';
        this.loading = false;
      }
    });
  }
}