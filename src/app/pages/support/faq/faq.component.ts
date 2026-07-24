import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent implements OnInit {
  faqs = [
    { question: 'Comment choisir ma filière ?', answer: 'Pour choisir votre filière, vous devez considérer vos intérêts et les métiers associés.' },
    { question: 'Quand commence la période de candidature ?', answer: 'La période de candidature commence en janvier et se termine en avril.' },
    { question: 'Quels sont les prérequis pour une licence en informatique ?', answer: 'Vous devez avoir un bac scientifique avec une spécialité en mathématiques ou en physique.' }
  ];
  constructor() { }

  ngOnInit(): void {
  }

}
