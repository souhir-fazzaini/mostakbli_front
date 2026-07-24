import { Component, OnInit } from '@angular/core';
import {NgForm} from "@angular/forms";

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.scss']
})
export class InscriptionComponent implements OnInit {
  email: string = '';
  password: string = '';

  onSubmit(form: NgForm) {
  }

  ngOnInit(): void {
  }

}
