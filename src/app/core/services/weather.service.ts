import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private baseUrl = `${environment.apiUrl}/weather`;

  constructor(private http: HttpClient) {}

  checkWeather(lat: number, lon: number): Observable<string> {
    const params = new HttpParams().set('lat', lat).set('lon', lon);
    return this.http.get(`${this.baseUrl}/check`, { params, responseType: 'text' });
  }
}
