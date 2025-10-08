import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CargoService {
  private crudUrl = 'http://localhost:8081/cargo'; // CRUD microservice
  private readUrl = 'http://localhost:8082/cargo'; // Read microservice

  constructor(private http: HttpClient) {}

  // Read operations
  getAll(): Observable<any> {
    return this.http.get(this.readUrl);
  }

  get(id: number): Observable<any> {
    return this.http.get(`${this.readUrl}/${id}`);
  }

  // CRUD operations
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