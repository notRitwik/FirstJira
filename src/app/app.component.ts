import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <nav>
      <a routerLink="/">Cargo List</a> |
      <a routerLink="/add-cargo">Add Cargo</a> |
      <a routerLink="/flights">Flights List</a> |
      <a routerLink="/add-flight">Add Flight</a> |
      <a routerLink="/bookings">Booking List</a> |
      <a routerLink="/add-booking">Add Booking</a>
    </nav>
    <router-outlet></router-outlet>
  `
  //did not make it in app.component.html because it was a small code 
  //can write it directly in template no need to make .html file
})
export class AppComponent {}