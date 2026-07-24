import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private dialogflowURL = 'https://dialogflow.googleapis.com/v2/projects/aqueous-scout-305619/agent/sessions/user123:detectIntent';

  constructor(private http: HttpClient) {}

  sendMessage(message: string, token: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });

    const body = {
      queryInput: {
        text: {
          text: message,
          languageCode: 'fr',
        },
      },
    };

    return this.http.post(this.dialogflowURL, body, { headers });
  }
}
