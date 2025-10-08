import { Component } from '@angular/core';
import { CargoBookingService } from '../../services/cargo-booking.service';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html'
})
export class BookingFormComponent {
  booking = { bookingId: '', cargoId: '', flightId: '', bookingDate: '', status: '' };
  constructor(private service: CargoBookingService) {}
  submit(): void {
    this.service.add(this.booking).subscribe(() => alert('Booking added'));
  }
}