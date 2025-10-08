import { Component } from '@angular/core';
import { CargoService } from '../../services/cargo.service';

@Component({
  selector: 'app-cargo-form',
  templateUrl: './cargo-form.component.html'
})
export class CargoFormComponent {
  cargo = { cargoId: '', description: '', weight: '', sender: '', receiver: '' };
  constructor(private service: CargoService) {}
  submit(): void {
    this.service.add(this.cargo).subscribe(() => alert('Cargo added'));
  }
}