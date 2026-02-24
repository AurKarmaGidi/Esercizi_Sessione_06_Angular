import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/**
 * Componente Calcolatrice
 * 
 * Calcolatrice con due modalità: normale e scientifica
 * Gestisce operazioni aritmetiche di base e funzioni scientifiche
 */
@Component({
  selector: 'app-calcolatrice',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calcolatrice.html',
  styleUrls: ['./calcolatrice.scss']
})
export class CalcolatriceComponent {
  /** Modalità corrente: 'normale' o 'scientifica' */
  modalita: 'normale' | 'scientifica' = 'normale';
  
  /** Testo visualizzato nel display */
  display = '0';
  
  /** Primo operando per le operazioni */
  primoOperando: number | null = null;
  
  /** Operatore selezionato (+, -, *, /) */
  operatore: string | null = null;
  
  /** Flag per sapere se stiamo inserendo il secondo operando */
  secondoOperandoInserimento = false;

  /**
   * Cambia la modalità della calcolatrice
   * @param modalita 'normale' o 'scientifica'
   */
  setModalita(modalita: 'normale' | 'scientifica') {
    console.log('CALCOLATRICE: Cambio modalità da', this.modalita, 'a', modalita);
    this.modalita = modalita;
  }

  /**
   * Inserisce un numero nel display
   * @param num Il numero da inserire (come stringa)
   */
  inserisciNumero(num: string) {
    console.log('CALCOLATRICE: Inserito numero:', num);
    
    if (this.secondoOperandoInserimento) {
      // Se stiamo iniziando il secondo operando, sostituisci il display
      console.log('Inizio secondo operando');
      this.display = num;
      this.secondoOperandoInserimento = false;
    } else {
      // Altrimenti, concateniamo il numero al display esistente
      if (this.display === '0' && num !== '0') {
        this.display = num;
      } else if (this.display !== '0') {
        this.display += num;
      }
    }
    console.log('Display aggiornato:', this.display);
  }

  /**
   * Inserisce un operatore (+, -, *, /)
   * @param op L'operatore da inserire
   */
  inserisciOperatore(op: string) {
    console.log('CALCOLATRICE: Inserito operatore:', op);
    
    if (this.primoOperando === null) {
      // Primo operando: salva il numero corrente come primo operando
      this.primoOperando = parseFloat(this.display);
      this.operatore = op;
      this.secondoOperandoInserimento = true;
      console.log('Primo operando:', this.primoOperando);
    } else if (this.operatore && !this.secondoOperandoInserimento) {
      // Abbiamo già un primo operando e un operatore, calcola il risultato
      console.log('Calcolo intermedio');
      this.calcola();
      this.primoOperando = parseFloat(this.display);
      this.operatore = op;
      this.secondoOperandoInserimento = true;
    } else {
      // Cambia operatore senza calcolare
      this.operatore = op;
      console.log('Operatore cambiato in:', op);
    }
  }

  /**
   * Esegue il calcolo tra primo e secondo operando
   */
  calcola() {
    console.log('CALCOLATRICE: Esecuzione calcolo');
    
    if (this.primoOperando !== null && this.operatore) {
      const secondo = parseFloat(this.display);
      console.log('Calcolo:', this.primoOperando, this.operatore, secondo);
      
      let risultato: number;

      switch (this.operatore) {
        case '+':
          risultato = this.primoOperando + secondo;
          break;
        case '-':
          risultato = this.primoOperando - secondo;
          break;
        case '*':
          risultato = this.primoOperando * secondo;
          break;
        case '/':
          if (secondo === 0) {
            console.log('ERRORE: Divisione per zero!');
            this.display = 'Errore';
            this.resetCalcolo();
            return;
          }
          risultato = this.primoOperando / secondo;
          break;
        default:
          console.log('Operatore non riconosciuto');
          return;
      }

      console.log('Risultato calcolo:', risultato);
      this.display = risultato.toString();
      this.primoOperando = null;
      this.operatore = null;
    }
  }

  // ----- FUNZIONI SCIENTIFICHE -----

  /**
   * Calcola il seno del numero visualizzato
   */
  seno() {
    const valore = parseFloat(this.display);
    console.log('CALCOLATRICE: sin(', valore, ')');
    this.display = Math.sin(valore).toFixed(4).toString();
    console.log('Risultato:', this.display);
  }

  /**
   * Calcola il coseno del numero visualizzato
   */
  coseno() {
    const valore = parseFloat(this.display);
    console.log('CALCOLATRICE: cos(', valore, ')');
    this.display = Math.cos(valore).toFixed(4).toString();
    console.log('Risultato:', this.display);
  }

  /**
   * Calcola la tangente del numero visualizzato
   */
  tangente() {
    const valore = parseFloat(this.display);
    console.log('CALCOLATRICE: tan(', valore, ')');
    this.display = Math.tan(valore).toFixed(4).toString();
    console.log('Risultato:', this.display);
  }

  /**
   * Calcola il logaritmo in base 10 del numero visualizzato
   */
  logaritmo() {
    const valore = parseFloat(this.display);
    console.log('CALCOLATRICE: log10(', valore, ')');
    
    if (valore <= 0) {
      console.log('ERRORE: Logaritmo di numero <= 0');
      this.display = 'Errore';
      this.resetCalcolo();
      return;
    }
    
    this.display = Math.log10(valore).toFixed(4).toString();
    console.log('Risultato:', this.display);
  }

  /**
   * Calcola il quadrato del numero visualizzato
   */
  potenza2() {
    const valore = parseFloat(this.display);
    console.log('CALCOLATRICE: ', valore, '²');
    this.display = Math.pow(valore, 2).toString();
    console.log('Risultato:', this.display);
  }

  /**
   * Calcola la radice quadrata del numero visualizzato
   */
  radiceQuadrata() {
    const valore = parseFloat(this.display);
    console.log('CALCOLATRICE: √', valore);
    
    if (valore < 0) {
      console.log('ERRORE: Radice di numero negativo');
      this.display = 'Errore';
      this.resetCalcolo();
      return;
    }
    
    this.display = Math.sqrt(valore).toFixed(4).toString();
    console.log('Risultato:', this.display);
  }

  /**
   * Resetta lo stato del calcolo (mantiene il display)
   */
  resetCalcolo() {
    this.primoOperando = null;
    this.operatore = null;
    this.secondoOperandoInserimento = false;
  }

  /**
   * Cancella tutto e resetta la calcolatrice
   */
  cancella() {
    console.log('CALCOLATRICE: Reset totale');
    this.display = '0';
    this.primoOperando = null;
    this.operatore = null;
    this.secondoOperandoInserimento = false;
  }

  /**
   * Aggiunge il punto decimale
   */
  punto() {
    if (!this.display.includes('.')) {
      this.display += '.';
      console.log('CALCOLATRICE: Aggiunto punto decimale');
    }
  }
}