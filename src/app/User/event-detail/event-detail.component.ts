
// src/app/event-detail/event-detail.component.ts

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from 'src/app/Services/event.service';
import { Event } from 'src/models';

@Component({

  selector: 'app-event-detail',

  templateUrl: './event-detail.component.html',

  styleUrls: ['./event-detail.component.css']

})

export class EventDetailComponent implements OnInit {

  event?: Event;

  loading = true;

  constructor(private route: ActivatedRoute, private es: EventService, private router: Router) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id')!;

    this.es.getEventById(id).subscribe(e => {

      this.event = e;

      this.loading = false;

    }, () => {

      // fallback to mock if there's a problem

      this.es.getMockEvents().subscribe(arr => {

        this.event = arr.find(x => x.id === id);

        this.loading = false;

      });

    });

  }

  bookNow() {

    if (!this.event) return;

    // open booking flow or call service; then navigate to booking history or confirmation

    this.es.bookEvent(this.event.id, { seats: 1 }).subscribe(() => {

      this.router.navigate(['/booking-history']);

    });

  }

}
 