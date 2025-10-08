import { Component, OnInit } from '@angular/core';
import { CargoService } from '../../services/cargo.service';

@Component({
  selector: 'app-cargo-list',
  templateUrl: './cargo-list.component.html'
})
export class CargoListComponent implements OnInit {
  cargos: any[] = [];
  constructor(private service: CargoService) {}
  ngOnInit(): void {
    this.service.getAll().subscribe(data => this.cargos = data);
  }
  delete(id: number): void {
    this.service.delete(id).subscribe(() => this.ngOnInit());
  }
  
}

//this component depends on the methods written in services, 
/// so we are calling a service through constructor - service is injected inside this component 
// called as component constrctor injection
// all methods of service is available now
// getAll() method is written once in service 
// i can call this in any component any number of times
