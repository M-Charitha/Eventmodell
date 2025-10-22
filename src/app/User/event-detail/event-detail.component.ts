import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { EventService } from 'src/app/Services/event.service';

import { EventModel } from 'src/models';

@Component({

  selector: 'app-event-detail',

  templateUrl: './event-detail.component.html',

  styleUrls: ['./event-detail.component.css']

})

export class EventDetailComponent implements OnInit {

  event?: EventModel;

  loading = true;

  error = '';

  constructor(

    private route: ActivatedRoute,

    private router: Router,

    private eventService: EventService

  ) {}

  ngOnInit(): void {

    const idParam = this.route.snapshot.paramMap.get('id');

    const eventId = idParam ? idParam.toString() : null;

    if (!eventId) {

      this.error = 'Invalid event ID.';

      this.loading = false;

      return;

    }

    this.eventService.getEventById(eventId).subscribe({

      next: (res) => {

        this.event = (res as any)?.data ? (res as any).data : res;

        this.loading = false;

      },

      error: (err) => {

        console.error('Error fetching event:', err);

        this.error = 'Unable to load event details.';

        this.loading = false;

      }

    });

  }

  onBookNow(): void {

    if (!this.event) return;

    this.router.navigate(['/book', this.event.id]);

  }

}
 

// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { EventService } from 'src/app/Services/event.service';
// import { EventModel } from 'src/models';
 
// @Component({
//   selector: 'app-event-detail',
//   templateUrl: './event-detail.component.html',
//   styleUrls: ['./event-detail.component.css'],
// })
// export class EventDetailComponent implements OnInit {
//   event?: EventModel;
//   loading = true;
//   error = '';
 
//   constructor(
//     private route: ActivatedRoute,
//     public router: Router,
//     private eventService: EventService
//   ) {}
 
//   ngOnInit(): void {
//     // ✅ Get event ID from route as STRING
//     const eventId = this.route.snapshot.paramMap.get('id');
 
//     if (!eventId) {
//       this.error = 'Invalid event ID.';
//       this.loading = false;
//       return;
//     }
 
//     // ✅ Pass eventId as string directly
//     this.eventService.getEventById(eventId).subscribe({
//       next: (res) => {
//         this.event = (res as any)?.data ? (res as any).data : res;
//         this.loading = false;
//       },
//       error: (err) => {
//         console.error('Error fetching event:', err);
//         this.error = 'Unable to load event details.';
//         this.loading = false;
//       },
//     });
//   }
 
//   onBookNow(): void {
//     if (!this.event) return;
//     this.router.navigate(['/book', this.event.id]);
//   }
// }
 