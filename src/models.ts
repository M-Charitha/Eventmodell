
// Booking model

export interface Booking {
  id?: number;
  eventId: number;
  eventTitle: string;
  bookingDate?: string;
  bookedAt:string;
  totalPrice:string;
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
  stockQuantity(arg0: number, stockQuantity: any): number;
  data: any;
  startDate: string; // ISO
  endDate: string;  // ISO
  venue: string;
  capacity?: number;
  status?: 'draft' | 'published' | 'cancelled' | 'completed';
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
  extra?: Record<string, any>;
  id: string;
  title: string;
  description: string;
  date: string;      // ISO date string
  day: string;       // e.g., "Monday"
  price: number;
  rating: number;
  type: 'conference' | 'workshop' | 'seminar' | 'webinar';
  imageUrl: string;
  category:string;

}
 