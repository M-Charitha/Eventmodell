import { Component, OnInit } from '@angular/core';

import { BookingService } from 'src/app/Services/booking.service';

import { Booking } from 'src/models';

@Component({

  selector: 'app-booking-history',

  templateUrl: './booking-history.component.html',

  styleUrls: ['./booking-history.component.css']

})

export class BookingHistoryComponent implements OnInit {

  bookings: Booking[] = [];

  loading = true;

  error = '';

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {

    // ✅ Fetch user bookings from backend instead of mock data

    this.bookingService.getBookingHistory().subscribe({

      next: (res) => {

        this.bookings = res;

        this.loading = false;

      },

      error: (err) => {

        console.error('Error fetching booking history:', err);

        this.error = 'Failed to load booking history.';

        this.loading = false;

      }

    });

  }

}
 