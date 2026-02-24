import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BottoneComponent } from './components/bottone/bottone';
import { MessaggioComponent } from './components/messaggio/messaggio';
import { MenuTendinaComponent } from './components/menu-tendina/menu-tendina';
import { CalcolatriceComponent } from './components/calcolatrice/calcolatrice';

/**
 * Componente principale dell'applicazione
 * Contiene tutti gli esercizi e gestisce la comunicazione tra componenti
 */
@Component({
  selector: 'app-root', // Tag HTML per usare questo componente: <app-root></app-root>
  standalone: true, // Componente autonomo (non dipende da moduli)
  imports: [RouterOutlet, BottoneComponent, MessaggioComponent, MenuTendinaComponent, CalcolatriceComponent],
  templateUrl: './app.html', 
  styleUrls: ['./app.scss'],
})
export class App {
  title = 'angular-esercizi';
  
  // ----- ESERCIZIO 6 -----
  /** Variabile che controlla la visibilità della scritta */
  scrittaVisibile = false;

  /**
   * Metodo attivato dal click del pulsante
   * Mostra la scritta e logga l'azione nella console
   */
  mostraScritta() {
    console.log('ESERCIZIO 6: Pulsante cliccato!');
  }

  // ----- ESERCIZIO 7 -----
  /** Variabile che controlla la visibilità del messaggio nel componente figlio */
  messaggioVisibile = false;

  /**
   * Metodo attivato dall'evento emesso dal componente Bottone
   * Mostra il messaggio nel componente Messaggio
   */
  mostraMessaggio() {
    console.log('ESERCIZIO 7: Evento ricevuto dal componente Padre bottone.ts!');
    this.messaggioVisibile = true;
  }

  // ----- ESERCIZIO 8 -----
  /** Array di opzioni per il menu a tendina */
  opzioniMenu = [
    { id: 1, testo: 'Rosso' },
    { id: 2, testo: 'Verde' },
    { id: 3, testo: 'Blu' },
    { id: 4, testo: 'Giallo' },
    { id: 5, testo: 'Arancione' }
  ];

  /** Variabile che memorizza l'elemento selezionato dal menu */
  selezioneCorrente: any = null;

  /**
   * Metodo attivato quando un elemento del menu viene selezionato
   * @param item L'elemento selezionato emesso dal componente MenuTendina
   */
  onItemSelezionato(item: any) {
    console.log('ESERCIZIO 8: Elemento selezionato dal menu!');
    console.log('Elemento selezionato:', item);
    console.log('ID:', item.id);
    console.log('Testo:', item.testo);
    this.selezioneCorrente = item;
  }
}