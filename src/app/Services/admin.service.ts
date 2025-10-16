import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })

export class AdminService {

  private baseUrl = 'https://localhost:7037/api/admin/events'; // your backend URL

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {

    const token = localStorage.getItem('token');

    return new HttpHeaders({

      Authorization: `Bearer ${token}`,

    });

  }

  /** 🔹 Fetch events (supports optional filters) */

  getEvents(filters?: { status?: string; q?: string; from?: string; to?: string; page?: number; pageSize?: number }): Observable<any> {

    let params = new HttpParams();

    if (filters) {

      Object.entries(filters).forEach(([key, value]) => {

        if (value) params = params.set(key, value);

      });

    }

    return this.http.get(this.baseUrl, { headers: this.getAuthHeaders(), params });

  }

  /** 🔹 Get a single event by id */

  getEvent(id: number): Observable<any> {

    return this.http.get(`${this.baseUrl}/${id}`, { headers: this.getAuthHeaders() });

  }

  /** 🔹 Add new event (accepts FormData or JSON) */

  addEvent(payload: any): Observable<any> {

    const body = payload instanceof FormData ? payload : { ...payload };

    return this.http.post(this.baseUrl, body, { headers: this.getAuthHeaders() });

  }

  /** 🔹 Update event (PUT) */

  updateEvent(id: number, payload: any): Observable<any> {

    const body = payload instanceof FormData ? payload : { ...payload };

    return this.http.put(`${this.baseUrl}/${id}`, body, { headers: this.getAuthHeaders() });

  }

  /** 🔹 Delete event */

  deleteEvent(id: number): Observable<any> {

    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getAuthHeaders() });

  }

  /** 🔹 (Optional) Publish / Unpublish toggle */

  toggleStatus(id: number, status: string): Observable<any> {

    return this.http.put(`${this.baseUrl}/${id}/status`, { status }, { headers: this.getAuthHeaders() });

  }

  /** 🔹 (Optional) Analytics data for charts */

  getAnalytics(range?: { from?: string; to?: string; groupBy?: string }): Observable<any> {

    const url = `${this.baseUrl}/analytics`;

    let params = new HttpParams();

    if (range) {

      Object.entries(range).forEach(([k, v]) => {

        if (v) params = params.set(k, v);

      });

    }

    return this.http.get(url, { headers: this.getAuthHeaders(), params });

  }

}
 