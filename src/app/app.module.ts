import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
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
import { AdminDashboardComponent } from './Admin/Admindashboard/dashboard.component';
import { CommonModule } from '@angular/common';
import { SortByPipe } from './pipes/sort-by.pipe';
import { PastEventsComponent } from './Admin/past-events/past-events.component';
import { UpcomingEventsComponent } from './Admin/upcoming-events/upcoming-events.component';
import { EventCreateComponent } from './Admin/event-create/event-create.component';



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
    AdminDashboardComponent,
    SortByPipe,
    PastEventsComponent,
    UpcomingEventsComponent,
    EventCreateComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    CommonModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
