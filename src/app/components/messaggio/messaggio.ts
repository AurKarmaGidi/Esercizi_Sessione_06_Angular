import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-messaggio',
  standalone: true,
  templateUrl: './messaggio.html',
  styleUrls: ['./messaggio.scss'],
})
export class MessaggioComponent {
  @Input() visibile = false;
}
