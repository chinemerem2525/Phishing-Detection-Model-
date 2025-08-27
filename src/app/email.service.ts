import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmailService {
  private base = 'http://localhost:3000'; // backend

  constructor(private http: HttpClient) {}

  predict(subject: string, body: string): Observable<any> {
    return this.http.post<any>(`${this.base}/predict`, { subject, body });
  }

  trainFromDB(): Observable<any> {
    return this.http.post<any>(`${this.base}/train`, {});
  }

  addDataset(subject: string, body: string, label: string): Observable<any> {
    return this.http.post<any>(`${this.base}/dataset`, { subject, body, label });
  }
}
