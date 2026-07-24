import { Component, OnInit } from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'section',
  templateUrl: './section.component.html',
  styleUrls: ['./section.component.scss']
})
export class SectionComponent implements OnInit {
  selectedSection: string | null = null;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }
  selectSection(section: string): void {
    this.selectedSection = section;
    console.log(`Section choisie : ${section}`);
    // Ajouter ici la logique pour enregistrer la section choisie (ex. appel API).
    if (section === 'Mathématique') {
      this.router.navigate(['/formulaire-mathematiques']); // Redirection vers le formulaire
    }
    // Gér
  }

}
