import { Component, OnInit } from '@angular/core';

import { EventModel } from 'src/models';

import { EventService } from 'src/app/Services/event.service';

import { Router } from '@angular/router';

@Component({

  selector: 'app-admin-dashboard',

  templateUrl: './dashboard.component.html',

  styleUrls: ['./dashboard.component.css']

})

export class AdminDashboardComponent implements OnInit {

  events: EventModel[] = [];

  loading = true;

  error = '';

  constructor(private es: EventService, private router: Router) {}

  ngOnInit(): void {

    this.loadEvents();

  }

  loadEvents() {

    this.loading = true;

    this.es.getAllAdminEvents().subscribe({

      next: (res) => {

        this.events = res || [];

        this.loading = false;

      },

      error: (err) => {

        console.error(err);

        this.error = 'Unable to load events.';

        this.loading = false;

      }

    });

  }

  createEvent() {

    this.router.navigate(['/admin/event-create']);

  }

  editEvent(event: EventModel) {

    this.router.navigate(['/admin/event-edit', event.id]);

  }

  deleteEvent(event: EventModel) {

    if (!confirm(`Are you sure you want to delete "${event.title}"?`)) return;

    this.es.deleteAdminEvent(event.id).subscribe({

      next: () => this.loadEvents(),

      error: (err) => console.error('Delete failed', err)

    });

  }

}
 