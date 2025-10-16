import { Component,Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})

export class AdminSidebarComponent {

  @Output() filterChanged = new EventEmitter<any>();

  filters = {

    status: '',

    q: '',

    from: '',

    to: ''

  };

  apply() {

    this.filterChanged.emit(this.filters);

  }

  clear() {

    this.filters = { status: '', q: '', from: '', to: '' };

    this.apply();

  }

}
 