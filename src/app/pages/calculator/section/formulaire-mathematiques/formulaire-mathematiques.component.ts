import { Component, OnInit } from '@angular/core';
import {Filiere, OrientationService} from "../../../../shared/orientation.service";

@Component({
  selector: 'app-formulaire-mathematiques',
  templateUrl: './formulaire-mathematiques.component.html',
  styleUrls: ['./formulaire-mathematiques.component.scss']
})
export class FormulaireMathematiquesComponent implements OnInit {
  mathNotes: number | null = null;
  physiqueNotes: number | null = null;
  chimieNotes: number | null = null;
  informatiqueNotes: number | null = null;

  resultat: number | null = null;
  filieres: Filiere[] = [];
  erreur: string | null = null;

  // Coefficients approximatifs section Mathématiques
  // ⚠️ À vérifier/ajuster avec le barème officiel du Ministère
  private readonly COEFF_MATH = 4;
  private readonly COEFF_PHYSIQUE = 3;
  private readonly COEFF_CHIMIE = 1.5;
  private readonly COEFF_INFORMATIQUE = 1.5;

  constructor(private orientationService: OrientationService) {}

  ngOnInit(): void {}

  calculerResultat(): void {
    this.erreur = null;
    this.filieres = [];

    if (
      this.mathNotes == null ||
      this.physiqueNotes == null ||
      this.chimieNotes == null ||
      this.informatiqueNotes == null
    ) {
      this.erreur = 'Merci de remplir toutes les notes avant de calculer.';
      return;
    }

    const sommeCoeffs = this.COEFF_MATH + this.COEFF_PHYSIQUE + this.COEFF_CHIMIE + this.COEFF_INFORMATIQUE;
    const sommePonderee =
      this.mathNotes * this.COEFF_MATH +
      this.physiqueNotes * this.COEFF_PHYSIQUE +
      this.chimieNotes * this.COEFF_CHIMIE +
      this.informatiqueNotes * this.COEFF_INFORMATIQUE;

    this.resultat = sommePonderee / sommeCoeffs;

    // Envoi au backend pour récupérer les filières compatibles
    this.orientationService.getFilieresCompatibles(this.resultat, 'MATHEMATIQUES').subscribe({
      next: (data) => {
        this.filieres = data;
      },
      error: (err) => {
        console.error(err);
        this.erreur = "Impossible de récupérer les filières. Vérifie que le serveur backend est démarré.";
      }
    });
  }
}
