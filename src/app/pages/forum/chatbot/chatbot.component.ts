import { Component, OnInit } from '@angular/core';
import {ChatService} from "../../../../chat/chat.service";

@Component({
  selector: 'chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent implements OnInit {
  messages: { type: string, text: string }[] = []; // Type ajouté pour différencier l'utilisateur et le bot
  userMessage: string = '';
  constructor(private chatService: ChatService) {}
  ngOnInit(): void {
  }
  sendMessage() {
    if (this.userMessage.trim() !== '') {
      // Ajoute le message de l'utilisateur dans la liste des messages
      this.messages.push({ type: 'user', text: this.userMessage });
      const token = 'ya29.c.c0ASRK0GZsR5r13gugq7I-_eszFa7xCX7xdsfS9AagIdW7k4o7_YHade7yc8DpkEqvgEnH8cNFVQpU2GmyfhWoWkQ-q2gzhKgUvFhndBvWF34clVDrmOcvd49ZeoMX81jp5Co2UKXz4tiqhMt2N9ks_K_1M7IHp51InuijSpcWrrcMdzg4-yyP3Iv4S8iH31tyn0uOH27R9cCd69CqfTwWZtW4RDXytY3I3OlTv5QMwvQJTqqoEBi6HwQUm5Nm7psVODNGf8HdI472GgubIBPthS29UV71Rklgk9jrJSwGTva_mrMaYb53lhzgYIttuNrEUFURMwByy5_bxmBrvkOndjb3A-UXyYAbPCYt_ap_AeOIkOiMtAatHJTLE6rtkEkssgrZWgH399Cw9030Q-4Ufq-q98yasIgunsv7daM-gqdu9cr10x1ixeuqblFMmzpqmzxFSJ-U5cMUu9qXh-hlxofogncYas-IbmizZMW_ggW2wk1xq-lfijBsVirtYw7zMcUxham-3VOMUU4g4SeemUBrnv_bdSZmF2mby0x_6vczJ8RfZF5wn-0nUkJ0jiXj2mxSBdYIeXovcQ0rFftqm2Vcz4YdYiog37dSskFcZXfOknWuy9SZv8rdppIgQ3k630phXcm9X9Qm1v95dzoYp1j7JngruVmmvk35qnVZX0Bu4Xpu8fqWyhy6_rbcOtxOh0SbsYiZ4US2-cIU21V4uzBt9u_MJoB5YVelmvysOktB8_t5YkFeIgsidpjjbjedx2rRZUX_St1iiRs9F3r1yySopbM03klroYoI64ik8S76tQ-Yj_kQbygU4VihuaIp-ww5SyJZy6ObgV9ObmsYJb8426Sz-bf-5ni5IBuzi1Iqbg3lqVfRR2qt9eqiu5QB4J3Uuzwi-szq4Xsp-gklVj_Bc4_vmbcwBIU9Ju7sqO-Xe_wvJ8ZtF5oYSdRVg29zzZR9X_Fvp1ouB_gmwnpiyWWB3_kdcoUUpSaqjqfU4cS_c7lc0X3vlwi';
      this.chatService.sendMessage(this.userMessage, token).subscribe(
        response => {
          // Ajoute la réponse du chatbot dans la liste des messages
          const fulfillmentText = response.queryResult.fulfillmentText;
          this.messages.push({ type: 'bot', text: fulfillmentText });
        },
        error => {
          console.error('Erreur:', error);}
      );


      // Réinitialise le message utilisateur
      this.userMessage = '';
    }
  }
}


