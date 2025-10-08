import { Component, OnInit } from '@angular/core';
import { CargoBookingService } from '../../services/cargo-booking.service';

@Component({
  selector: 'app-booking-list',
  templateUrl: './booking-list.component.html'
})
export class BookingListComponent implements OnInit {
  bookings: any[] = [];
  constructor(private service: CargoBookingService) {}
  ngOnInit(): void {
    this.service.getAll().subscribe(data => this.bookings = data);
  }
  delete(id: number): void {
    this.service.delete(id).subscribe(() => this.ngOnInit());
  }
}