import { Component, OnInit } from '@angular/core';
import {Filiere, OrientationService} from "../shared/orientation.service";

@Component({
  selector: 'app-test-orientation',
  templateUrl: './test-orientation.component.html',
  styleUrls: ['./test-orientation.component.scss']
})
export class TestOrientationComponent implements OnInit {
  questions: any[] = [];
  reponsesChoisies: { [questionId: number]: number } = {};
  filieresRecommandees: Filiere[] = [];
  testTermine = false;
  chargement = true;
  erreur: string | null = null;

  constructor(private orientationService: OrientationService) {}

  ngOnInit(): void {
    this.chargerQuestions();
  }

  chargerQuestions(): void {
    this.chargement = true;
    this.erreur = null;

    this.orientationService.getQuestions().subscribe({
      next: (data) => {
        this.questions = data;
        this.chargement = false;
      },
      error: (err) => {
        console.error('Erreur chargement questions', err);
        this.erreur = "Impossible de charger le test. Verifie que le serveur backend est demarre.";
        this.chargement = false;
      }
    });
  }

  choisirOption(questionId: number, optionId: number): void {
    this.reponsesChoisies[questionId] = optionId;
  }

  estSelectionne(questionId: number, optionId: number): boolean {
    return this.reponsesChoisies[questionId] === optionId;
  }

  toutesLesQuestionsRepondues(): boolean {
    return this.questions.length > 0 &&
      this.questions.every(q => this.reponsesChoisies[q.id] !== undefined);
  }

  soumettre(): void {
    const optionIds = Object.values(this.reponsesChoisies);
    console.log("hh",optionIds)

    this.orientationService.soumettreTest(optionIds).subscribe({
      next: (filieres) => {
        this.filieresRecommandees = filieres;
        console.log("hhh", this.filieresRecommandees)
        this.testTermine = true;
      },
      error: (err) => {
        console.error('Erreur soumission test', err);
        this.erreur = "Erreur lors du calcul des resultats. Reessaie.";
      }
    });
  }

  recommencer(): void {
    this.reponsesChoisies = {};
    this.filieresRecommandees = [];
    this.testTermine = false;
    this.erreur = null;
  }
}
