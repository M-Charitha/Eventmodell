// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { LoginComponent } from './User/login/login.component';
// import { AdminLoginComponent } from './Admin/admin-login/admin-login.component';
// import { RegisterComponent} from './User/register/register.component';
// import { UserDashboardComponent } from './User/user-dashboard/user-dashboard.component';
// import { EventDetailComponent } from './User/event-detail/event-detail.component';
// import { EventFormComponent } from './Admin/event-form/event-form.component';
// import { CalendarViewComponent } from './User/calendar-view/calender-view.component';
// import { BookingHistoryComponent } from './User/booking-history/booking-history.component';
// import { AdminDashboardComponent } from './Admin/Admindashboard/dashboard.component';
// import { EventListComponent } from './Admin/event-list/event-list.component';
// import { authGuard } from './Services/auth.guard';
// import { adminGuard } from './Services/admin.guard';
// import { UpcomingEventsComponent } from './Admin/upcoming-events/upcoming-events.component';
// import { PastEventsComponent } from './Admin/past-events/past-events.component';

//  const routes: Routes = [
//   { path: '', redirectTo: '/login', pathMatch: 'full' },
//   { path: 'login', component: LoginComponent },
//   { path: 'register', component: RegisterComponent },
//   { path: 'dashboard', component: UserDashboardComponent, canActivate: [authGuard] },
//   { path: 'event/:id', component: EventDetailComponent, canActivate: [authGuard] },
//   { path: 'calendar', component: CalendarViewComponent, canActivate: [authGuard] },
//   { path: 'booking-history', component: BookingHistoryComponent, canActivate: [authGuard] },

//   { path:'admin-login',component:AdminLoginComponent, canActivate: [adminGuard]},
//   { path: 'admin-dashboard', component: AdminDashboardComponent,canActivate: [adminGuard], children: [
//      { path: '', redirectTo: 'events', pathMatch: 'full' },
//      { path: 'events', component: EventListComponent },
//      { path: 'events/new', component: EventFormComponent },
//      { path: 'upcoming-events', component: UpcomingEventsComponent },
//      { path: 'past-events', component: PastEventsComponent },
//      { path: 'events/:id/edit', component: EventFormComponent },
//      { path: '**', redirectTo: '/login' } // keep this LAST
//   ],
//   }
// ];
// @NgModule({
//  imports: [RouterModule.forRoot(routes)],
//  exports: [RouterModule]
// })
// export class AppRoutingModule { }



import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
 
import { LoginComponent } from './User/login/login.component';
import { AdminLoginComponent } from './Admin/admin-login/admin-login.component';
import { RegisterComponent } from './User/register/register.component';
import { UserDashboardComponent } from './User/user-dashboard/user-dashboard.component';
import { EventDetailComponent } from './User/event-detail/event-detail.component';
import { EventFormComponent } from './Admin/event-form/event-form.component';
import { CalendarViewComponent } from './User/calendar-view/calender-view.component';
import { BookingHistoryComponent } from './User/booking-history/booking-history.component';
import { AdminDashboardComponent } from './Admin/Admindashboard/dashboard.component';
import { EventListComponent } from './Admin/event-list/event-list.component';
import { authGuard } from './Services/auth.guard';
import { adminGuard } from './Services/admin.guard';
import { UpcomingEventsComponent } from './Admin/upcoming-events/upcoming-events.component';
import { PastEventsComponent } from './Admin/past-events/past-events.component';
import { EventCreateComponent } from './Admin/event-create/event-create.component';
 
const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
 
  // 🧍‍♀️ User routes
  { path: 'dashboard', component: UserDashboardComponent, canActivate: [authGuard] },
  { path: 'event/:id', component: EventDetailComponent, canActivate: [authGuard] },
  { path: 'calendar', component: CalendarViewComponent, canActivate: [authGuard] },
  { path: 'booking-history', component: BookingHistoryComponent, canActivate: [authGuard] },
 
  // 🧑‍💼 Admin routes
  { path: 'admin-login', component: AdminLoginComponent },
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      { path: 'events', component: EventListComponent },
      { path: 'events/new', component: EventFormComponent },
      { path: 'events/:id/edit', component: EventFormComponent },
      { path: 'admin/event-create', component: EventCreateComponent },
      { path: 'upcoming-events', component: UpcomingEventsComponent },
      { path: 'past-events', component: PastEventsComponent },
    ],
  },
 
  // ⚠️ Fallback route
  { path: '**', redirectTo: '/login' },
];
 
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
 
