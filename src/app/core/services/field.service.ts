import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SportField } from '../../models/field.model';

@Injectable({ providedIn: 'root' })
export class FieldService {
  private baseUrl = `${environment.apiUrl}/api/fields`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<SportField[]> {
    return this.http.get<SportField[]>(this.baseUrl);
  }

  getById(id: number): Observable<SportField> {
    return this.http.get<SportField>(`${this.baseUrl}/${id}`);
  }

  create(field: SportField): Observable<SportField> {
    return this.http.post<SportField>(this.baseUrl, field);
  }

  update(id: number, field: SportField): Observable<SportField> {
    return this.http.put<SportField>(`${this.baseUrl}/${id}`, field);
  }

  delete(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' });
  }
}
