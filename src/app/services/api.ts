import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com/users';

  constructor() { }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }
}