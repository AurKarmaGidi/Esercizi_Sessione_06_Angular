import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Libro {
  id: number;
  titolo: string;
  autore: string;
  anno: number;
}

@Injectable({
  providedIn: 'root'
})
export class LibroService {
  private libri: Libro[] = [
    { id: 1, titolo: 'Il Nome della Rosa', autore: 'Umberto Eco', anno: 1980 },
    { id: 2, titolo: '1984', autore: 'George Orwell', anno: 1949 },
    { id: 3, titolo: 'Il Piccolo Principe', autore: 'Antoine de Saint-Exupéry', anno: 1943 }
  ];

  constructor() { }

  getLibri(): Observable<Libro[]> {
    return of(this.libri);
  }

  getLibro(id: number): Observable<Libro | undefined> {
    const libro = this.libri.find(l => l.id === id);
    return of(libro);
  }

  aggiungiLibro(libro: Libro): Observable<Libro> {
    libro.id = this.libri.length + 1;
    this.libri.push(libro);
    return of(libro);
  }

  aggiornaLibro(libro: Libro): Observable<Libro> {
    const index = this.libri.findIndex(l => l.id === libro.id);
    if (index !== -1) {
      this.libri[index] = libro;
    }
    return of(libro);
  }

  eliminaLibro(id: number): Observable<boolean> {
    const index = this.libri.findIndex(l => l.id === id);
    if (index !== -1) {
      this.libri.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}