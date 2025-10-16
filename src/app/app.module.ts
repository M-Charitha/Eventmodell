import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './User/login/login.component';
import { AdminLoginComponent } from './Admin/admin-login/admin-login.component';
import { RegisterComponent } from './User/register/register.component';
import { UserDashboardComponent } from './User/user-dashboard/user-dashboard.component';
import { EventDetailComponent } from './User/event-detail/event-detail.component';
import { CalendarViewComponent } from './User/calendar-view/calender-view.component';
import { BookingHistoryComponent } from './User/booking-history/booking-history.component';
import { DashboardComponent } from './Admin/dashboard/dashboard.component';

import { AdminSidebarComponent } from './Admin/sidebar/sidebar.component'; 
import { AdminHeaderComponent } from './Admin/header/header.component';
import { EventListComponent } from './Admin/event-list/event-list.component';
import { EventFormComponent } from './Admin/event-form/event-form.component';
import { SortByPipe } from './pipes/sort-by.pipe';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    AdminLoginComponent,
    RegisterComponent,
    UserDashboardComponent,
    EventDetailComponent,
    CalendarViewComponent,
    BookingHistoryComponent,
    DashboardComponent,
    AdminHeaderComponent,
    AdminSidebarComponent,
    EventListComponent,
    EventFormComponent,
    SortByPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
