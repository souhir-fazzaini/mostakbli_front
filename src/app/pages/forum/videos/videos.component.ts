import { Component, OnInit } from '@angular/core';
import {DomSanitizer} from "@angular/platform-browser";

@Component({
  selector: 'videos',
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss']
})
export class VideosComponent implements OnInit {
  specialties = [];

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.loadSpecialties();
  }

  loadSpecialties() {
    // Charger les spécialités et les vidéos des anciens étudiants
    this.specialties = [
      {
        nom: 'Mathématiques',
        videos: [
          {
            titre: 'Mon expérience en Mathématiques',
            videoUrl: 'https://www.youtube.com/embed/xyz123',
            description: 'Comment j’ai réussi en Mathématiques au baccalauréat.'
          },
          {
            titre: 'Conseils en Mathématiques',
            videoUrl: 'https://www.youtube.com/embed/abc456',
            description: 'Des astuces pour exceller en Mathématiques.'
          }
        ]
      },
      {
        nom: 'Sciences Physiques',
        videos: [
          {
            titre: 'Ma spécialité en Physique',
            videoUrl: 'https://www.youtube.com/embed/def789',
            description: 'Mon parcours et mes conseils en Sciences Physiques.'
          }
        ]
      },
      {
        nom: 'Informatique',
        videos: [
          {
            titre: 'Étudier l\'Informatique',
            videoUrl: 'https://www.youtube.com/embed/ghi012',
            description: 'Pourquoi j’ai choisi l’Informatique après le baccalauréat.'
          }
        ]
      },
      // Ajoutez d'autres spécialités et vidéos ici selon besoin
    ];
  }
}
