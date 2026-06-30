import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Serie {
  id?: number;
  title: string;
  year: number;
  seasons: number;
  genres: string[];
  creator: string;
  actors: string[];
  plot: string;
  rating: number;
}

@Injectable({ providedIn: 'root' })
export class SerieService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3001/series';

  getAll(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.url);
  }

  getLancamentos(anoLimite: number): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.url).pipe(
      map(series => series.filter(s => s.year >= anoLimite))
    );
  }

  getById(id: number): Observable<Serie> {
    return this.http.get<Serie>(`${this.url}/${id}`);
  }

  create(serie: Serie): Observable<Serie> {
    return this.http.post<Serie>(this.url, serie);
  }

  update(id: number, serie: Serie): Observable<Serie> {
    return this.http.put<Serie>(`${this.url}/${id}`, serie);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
