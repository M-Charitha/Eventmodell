import { Component ,Output,EventEmitter} from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class AdminHeaderComponent {

  @Output() toggleSidebar = new EventEmitter<void>();

}
 