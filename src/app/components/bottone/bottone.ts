import { Component, EventEmitter, Output } from '@angular/core';

/**
 * Componente Bottone
 * 
 * Un componente semplice che emette un evento quando viene cliccato.
 * Utile per dimostrare la comunicazione da figlio a parente (@Output)
 */
@Component({
  selector: 'app-bottone', // Tag HTML: <app-bottone></app-bottone>
  standalone: true,
  templateUrl: './bottone.html',
  styleUrls: ['./bottone.scss']
})
export class BottoneComponent {
  /**
   * EventEmitter che notifica al componente padre quando il bottone viene premuto
   * @Output permette al componente di "emettere" eventi verso l'esterno
   */
  @Output() bottonePremuto = new EventEmitter<void>();

  /**
   * Metodo chiamato quando l'utente clicca il bottone
   * Emette l'evento verso il componente padre (AppComponent)
   */
  premiBottone() {
    console.log('COMPONENTE BOTTONE: Pulsante cliccato!');
    console.log('Emetto evento "bottonePremuto" verso il padre');
    this.bottonePremuto.emit();
  }
}