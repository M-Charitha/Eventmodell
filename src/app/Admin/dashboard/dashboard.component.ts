import { Component } from '@angular/core';
import { AdminSidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
toggleSidebar() {
this.sidebarOpen = !this.sidebarOpen;
throw new Error('Method not implemented.');
}

  sidebarOpen: boolean = true; // ✅ Add this line
  onFilterChange($event: Event) {
  throw new Error('Method not implemented.');
}

}


export class AdminDashboardComponent {

  sidebarOpen = true;

  toggleSidebar() {

    this.sidebarOpen = !this.sidebarOpen;

  }

  onFilterChange(filters: any) {

    // We broadcast using a simple custom event via window; the EventList listens to it.

    window.dispatchEvent(new CustomEvent('adminFiltersChanged', { detail: filters }));

  }

}
 