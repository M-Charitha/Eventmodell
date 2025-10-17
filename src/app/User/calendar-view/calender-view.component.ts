import { Component, OnInit } from '@angular/core';

import { EventModel } from 'src/models';

import { EventService } from 'src/app/Services/event.service';

@Component({

  selector: 'app-calendar-view',

  templateUrl: './calender-view.component.html',

  styleUrls: ['./calender-view.component.css']

})

export class CalendarViewComponent implements OnInit {

  events: EventModel[] = [];

  filteredEvents: EventModel[] = [];

  selectedType: string = 'all';

  colorMap: Record<string, string> = {

    conference: '#007bff',

    workshop: '#28a745',

    webinar: '#ffc107',

    meetup: '#17a2b8'

  };

  constructor(private es: EventService) {}

  ngOnInit(): void {

    this.loadEvents();

  }

  private loadEvents(): void {

    this.es.getAllEvents().subscribe({

      next: (arr: EventModel[]) => {

        if (Array.isArray(arr)) {

          this.events = arr.sort(

            (a, b) =>

              new Date(a.startDate).getTime() -

              new Date(b.startDate).getTime()

          );

          this.filteredEvents = [...this.events];

        }

      },

      error: (err) => console.error('Error loading events:', err)

    });

  }

  getColorKeys(): string[] {

    return Object.keys(this.colorMap);

  }

  filterEventsByType(event: any): void {

    const selectedType = event.target.value;

    this.selectedType = selectedType;

    this.filteredEvents =

      selectedType === 'all'

        ? [...this.events]

        : this.events.filter(

            (e) => e.category?.toLowerCase() === selectedType.toLowerCase()

          );

  }

  getColor(type: string | null | undefined): string {

    return type ? this.colorMap[type] ?? '#ccc' : '#ccc';

  }

}
 