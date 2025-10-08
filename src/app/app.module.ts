import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { CargoListComponent } from './components/cargo-list/cargo-list.component';
import { CargoFormComponent } from './components/cargo-form/cargo-form.component';
import { FlightsListComponent } from './components/flights-list/flights-list.component';
import { FlightsFormComponent } from './components/flights-form/flights-form.component';
import { BookingListComponent } from './components/booking-list/booking-list.component';
import { BookingFormComponent } from './components/booking-form/booking-form.component';

const routes: Routes = [
  { path: '', component: CargoListComponent },
  { path: 'add-cargo', component: CargoFormComponent },
  { path: 'flights', component: FlightsListComponent },
  { path: 'add-flight', component: FlightsFormComponent },
  { path: 'bookings', component: BookingListComponent },
  { path: 'add-booking', component: BookingFormComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    CargoListComponent,
    CargoFormComponent,
    FlightsListComponent,
    FlightsFormComponent,
    BookingListComponent,
    BookingFormComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }