import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit {
  messages: string[] = [];
  message: string = '';

  sendMessage() {
    if (this.message) {
      this.messages.push(this.message);
      this.message = ''; // Reset the input field
    }
  }
  constructor() { }

  ngOnInit(): void {
  }

}
