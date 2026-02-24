import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Interfaccia che definisce la struttura di un elemento del menu
 */
export interface MenuItem {
  id: any;      // Identificatore univoco
  testo: string; // Testo visualizzato
}

/**
 * Componente MenuTendina
 * 
 * Componente riutilizzabile per creare menu a tendina personalizzati
 * Riceve gli items dal padre (@Input) e restituisce l'elemento selezionato (@Output)
 */
@Component({
  selector: 'app-menu-tendina',
  imports: [CommonModule], // CommonModule serve per @if, @for, ngClass, ecc.
  templateUrl: './menu-tendina.html',
  styleUrls: ['./menu-tendina.scss']
})
export class MenuTendinaComponent {
  /** Array di elementi da visualizzare nel menu (ricevuto dal padre) */
  @Input() items: MenuItem[] = [];
  
  /** Testo di placeholder quando nessun elemento è selezionato (ricevuto dal padre) */
  @Input() placeholder = 'Seleziona un\'opzione';
  
  /** Evento emesso quando un elemento viene selezionato (invia l'elemento al padre) */
  @Output() itemSelezionato = new EventEmitter<MenuItem>();

  /** Stato del menu: true se aperto, false se chiuso */
  aperto = false;
  
  /** Stato: true se un elemento è stato selezionato */
  selezionato = false;
  
  /** Elemento attualmente selezionato */
  itemCorrente: MenuItem | null = null;

  /**
   * Alterna l'apertura/chiusura del menu
   */
  toggleMenu() {
    this.aperto = !this.aperto;
    console.log('MENU TENDINA: Menu', this.aperto ? 'aperto' : 'chiuso');
    if (this.aperto) {
      console.log('Elementi disponibili:', this.items.length);
    }
  }

  /**
   * Seleziona un elemento del menu
   * @param item L'elemento selezionato
   */
  selezionaItem(item: MenuItem) {
    console.log('MENU TENDINA: Elemento selezionato!');
    console.log('ID elemento:', item.id);
    console.log('Testo elemento:', item.testo);
    
    this.itemCorrente = item;
    this.selezionato = true;
    this.aperto = false;
    this.itemSelezionato.emit(item);
  }
}