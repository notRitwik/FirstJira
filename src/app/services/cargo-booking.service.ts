import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CargoBookingService {
  private crudUrl = 'http://localhost:8081/booking';
  private readUrl = 'http://localhost:8082/booking';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get(this.readUrl);
  }

  get(id: number): Observable<any> {
    return this.http.get(`${this.readUrl}/${id}`);
  }

  add(data: any): Observable<any> {
    return this.http.post(this.crudUrl, data);
  }

  update(id: number, data: any): Observable<any> {
    return this.http.put(`${this.crudUrl}/${id}`, data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.crudUrl}/${id}`);
  }
}