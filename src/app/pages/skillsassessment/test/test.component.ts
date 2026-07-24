import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'test',
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.scss']
})
export class TestComponent implements OnInit {
  questions = [
    {
      text: "Préférez-vous travailler sur des problèmes mathématiques ou des analyses littéraires ?",
      options: [
        { label: "Mathématiques", value: "math" },
        { label: "Littéraire", value: "lettres" }
      ]
    },
    {
      text: "Aimez-vous expérimenter en laboratoire ou analyser des données économiques ?",
      options: [
        { label: "Sciences", value: "science" },
        { label: "Économie", value: "economie" }
      ]
    },
    {
      text: "Préférez-vous résoudre des problèmes logiques ou écrire des essais ?",
      options: [
        { label: "Logique", value: "science" },
        { label: "Essai", value: "lettres" }
      ]
    },
    {
      text: "Aimez-vous travailler en équipe sur des projets ou seul sur des recherches ?",
      options: [
        { label: "En équipe", value: "social" },
        { label: "Seul", value: "individuel" }
      ]
    }
  ];

  answers: string[] = new Array(this.questions.length);
  resultat: string | null = null;

  calculerResultat() {
    const score = {
      math: 8,
      lettres: 0,
      science: 0,
      economie: 0,
      social: 0,
      individuel: 0
    };

    // Comptabiliser les réponses
    this.answers.forEach(answer => {
      if (answer) score[answer]++;
    });

    // Recommander une orientation en fonction du score
    if (score.math >= 2) {
      this.resultat = "Vous êtes orienté vers un parcours en Mathématiques. Ce domaine est idéal pour ceux qui aiment la logique et la résolution de problèmes complexes.";
    } else if (score.science >= 2) {
      this.resultat = "Un parcours en Sciences pourrait vous convenir. Ce domaine convient aux personnes curieuses et analytiques, avec un intérêt pour la recherche et l'expérimentation.";
    } else if (score.economie >= 2) {
      this.resultat = "L'économie semble être un bon choix pour vous. Ce domaine est parfait pour ceux qui s'intéressent aux finances, à la gestion et à la compréhension des dynamiques économiques.";
    } else if (score.lettres >= 2) {
      this.resultat = "Un parcours littéraire pourrait vous convenir. Ce domaine est idéal pour ceux qui aiment l'expression écrite, la culture et l'analyse littéraire.";
    } else if (score.social >= 2) {
      this.resultat = "Vous êtes orienté vers un parcours dans les sciences sociales ou le travail collaboratif. Ce domaine est parfait pour les personnes qui aiment interagir et travailler en équipe.";
    } else if (score.individuel >= 2) {
      this.resultat = "Vous pourriez être bien adapté à un domaine où le travail autonome est valorisé, comme la recherche ou la rédaction.";
    } else {
      this.resultat = "Votre profil est polyvalent, explorez différents domaines pour trouver votre voie. Vous avez des intérêts variés qui peuvent convenir à plusieurs types de parcours.";
    }
  }

  ngOnInit(): void {

    console.log(this.questions);  }
}
