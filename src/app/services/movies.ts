import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { MovieResponse, MovieDetail } from '../models/movie';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Movies {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  private apiToken = environment.apiToken;

  getPopularMovies(page: number = 1) {
    const headers = {
      Authorization: `Bearer ${this.apiToken}`,
    };
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/movie/popular?language=es-MX&page=${page}`,
      { headers }
    );
  }

  getTopRatedMovies(page: number = 1) {
    const headers = {
      Authorization: `Bearer ${this.apiToken}`,
    };
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/movie/top_rated?language=es-MX&page=${page}`,
      { headers }
    );
  }

  getUpcomingMovies(page: number = 1) {
    const headers = {
      Authorization: `Bearer ${this.apiToken}`,
    };
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/movie/upcoming?language=es-MX&page=${page}`,
      { headers }
    );
  }

  getMovieDetail(id: number): Observable<MovieDetail> {
    const headers = {
      Authorization: `Bearer ${this.apiToken}`,
    };
    return this.http.get<MovieDetail>(`${this.apiUrl}/movie/${id}?language=es-MX`, { headers });
  }

  searchMovies(query: string, page: number = 1): Observable<MovieResponse> {
    const headers = {
      Authorization: `Bearer ${this.apiToken}`,
    };
    return this.http.get<MovieResponse>(
      `${this.apiUrl}/search/movie?language=es-MX&query=${encodeURIComponent(query)}&page=${page}`,
      { headers }
    );
  }

  getImageUrl(path: string, size: string = 'w500'): string {
    return `${environment.imageUrl}/${size}${path}`;
  }
}
