import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent implements OnInit {
  name: string = '';
  email: string = '';
  message: string = '';

  onSubmit() {
    console.log('Form submitted!', { name: this.name, email: this.email, message: this.message });
    // Vous pouvez envoyer ces données à un serveur via un service ici.
  }
  constructor() { }

  ngOnInit(): void {
  }

}
