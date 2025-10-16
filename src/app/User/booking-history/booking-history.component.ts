import { Component } from '@angular/core';
import { Booking } from 'src/models';
import { EventService } from 'src/app/Services/event.service';


@Component({
  selector: 'app-booking-history',
  templateUrl: './booking-history.component.html',
  styleUrls: ['./booking-history.component.css']
})
export class BookingHistoryComponent {
  bookings: Booking[] = [];
 constructor(private es: EventService) {}
 ngOnInit(): void {
   this.es.getBookingHistory().subscribe(b => this.bookings = b);

}
}