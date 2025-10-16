// Event model

export interface Event {
  
  
  id: string;
  title: string;
  description: string;
  date: string;      // ISO date string
  day: string;       // e.g., "Monday"
  price: number;
  rating: number;
  type: 'conference' | 'workshop' | 'seminar' | 'webinar';
  imageUrl: string;
}

// Booking model

export interface Booking {

  id: number;
  userId: number;
  eventId: number;
  bookingDate: string;
  bookedAt:string;
  status: 'confirmed' | 'cancelled';

}

// User model

export interface User {

  id: number;
  name: string;
  email: string;
  password?: string;  // optional for security

}

export interface EventModel {

  id?: string | number;

  title: string;

  description?: string;

  startDate: string; // ISO

  endDate?: string;  // ISO

  location?: string;

  capacity?: number;

  price?: number;

  status?: 'draft' | 'published' | 'cancelled' | 'completed';

  tags?: string[];

  createdAt?: string;

  updatedAt?: string;

  extra?: Record<string, any>;

}
 