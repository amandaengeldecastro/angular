import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Filme {
  id?: number;
  title: string;
  year: number;
  runtime: number;
  genres: string[];
  director: string;
  actors: string[];
  plot: string;
  rating: number;
}

@Injectable({ providedIn: 'root' })
export class FilmeService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3001/movies';

  getAll(): Observable<Filme[]> {
    return this.http.get<Filme[]>(this.url);
  }

  getLancamentos(anoLimite: number): Observable<Filme[]> {
    return this.http.get<Filme[]>(this.url).pipe(
      map(filmes => filmes.filter(f => f.year >= anoLimite))
    );
  }

  getById(id: number): Observable<Filme> {
    return this.http.get<Filme>(`${this.url}/${id}`);
  }

  create(filme: Filme): Observable<Filme> {
    return this.http.post<Filme>(this.url, filme);
  }

  update(id: number, filme: Filme): Observable<Filme> {
    return this.http.put<Filme>(`${this.url}/${id}`, filme);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
