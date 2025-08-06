import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
 
  constructor(private http:HttpClient) { }
  getCustomersLarge() {
    return this.http.get<any>('assets/data/mock-data.json')
        .toPromise()
        .then(res => res.data)
        .then(data => { return data; });
}
}
