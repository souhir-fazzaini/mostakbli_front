import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Filiere {
  id: number;
  nom: string;
  description: string;
  seuilMinimum: number;
  section: string;
  categorie: string;
  tauxEmploi: string;
  salaireMoyenDebutant: string;
  dureeEtudes: string;
  universitesPrincipales: string;
  secteursQuiRecrutent: string;
  temoignage: string;
}

@Injectable({
  providedIn: 'root'
})
export class OrientationService {
  private apiUrl = 'http://localhost:8080/api/orientation';
  private testApiUrl = 'http://localhost:8080/api/test-orientation';

  constructor(private http: HttpClient) {}

  getFilieresCompatibles(moyenne: number, section: string): Observable<Filiere[]> {
    return this.http.post<Filiere[]>(`${this.apiUrl}/filieres-compatibles`, {
      moyenne,
      section
    });
  }

  getQuestions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.testApiUrl}/questions`);
  }

  soumettreTest(optionIds: number[]): Observable<Filiere[]> {
    return this.http.post<Filiere[]>(`${this.testApiUrl}/resultat`, { optionIds });
  }
}
