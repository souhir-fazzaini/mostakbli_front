import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class DialogflowService {
  private baseUrl="https://www.googleapis.com/robot/v1/metadata/x509/bacetapres%40aqueous-scout-305619.iam.gserviceaccount.com"
  private token
  constructor(private http: HttpClient) {}
  public getResponse(query: string): Observable<any> {
    const data = {
      lang: 'fr',
      sessionId: '12345',
      query: query,
    };

    return this.http.post(`${this.baseUrl}`, data, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
  }
}
