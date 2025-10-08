import { Component, OnInit } from '@angular/core';
import { FlightsService } from '../../services/flights.service';

@Component({
  selector: 'app-flights-list',
  templateUrl: './flights-list.component.html'
})
export class FlightsListComponent implements OnInit {
  flights: any[] = [];
  constructor(private service: FlightsService) {}
  ngOnInit(): void {
    this.service.getAll().subscribe(data => this.flights = data);
  }
  delete(id: number): void {
    this.service.delete(id).subscribe(() => this.ngOnInit());
  }
}