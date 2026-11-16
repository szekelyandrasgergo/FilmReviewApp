import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Film } from '../_model/film';
import { GenreStatResult } from '../_model/genre-stat-result';

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private http = inject(HttpClient);
  private apiUrl = '/api/film';

  getAll(): Observable<Film[]> {
    return this.http.get<Film[]>(this.apiUrl);
  }

  getOne(id: string): Observable<Film> {
    return this.http.get<Film>(`${this.apiUrl}/${id}`);
  }

  create(film: Film): Observable<Film> {
    return this.http.post<Film>(this.apiUrl, film);
  }

  update(id: string, film: Film): Observable<Film> {
    return this.http.put<Film>(`${this.apiUrl}/${id}`, film);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTopRated(): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.apiUrl}/top-rated`);
  }

  getWorstRated(): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.apiUrl}/worst-rated`);
  }

  getLongest(): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.apiUrl}/longest`);
  }

  getShortest(): Observable<Film[]> {
    return this.http.get<Film[]>(`${this.apiUrl}/shortest`);
  }

  getGenreStats(): Observable<GenreStatResult[]> {
    return this.http.get<GenreStatResult[]>(`${this.apiUrl}/stats/genres`);
  }
}
