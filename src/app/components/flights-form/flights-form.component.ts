import { Component } from '@angular/core';
import { FlightsService } from '../../services/flights.service';

@Component({
  selector: 'app-flights-form',
  templateUrl: './flights-form.component.html'
})
export class FlightsFormComponent {
  flight = { flightId: 0, origin: '', destination: '', departureTime: '', arrivalTime: '' };
  constructor(private service: FlightsService) {}
  
submit(): void {
  if (!this.flight.flightId) {
    this.flight.flightId = Date.now(); 
  }
  this.service.add(this.flight).subscribe(() => alert('Flight added'));
}

}