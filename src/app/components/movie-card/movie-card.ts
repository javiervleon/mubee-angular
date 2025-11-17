import { Component, inject, Input } from '@angular/core';
import { Movie } from '../../models/movie';
import { Router } from '@angular/router';
import { Movies } from '../../services/movies';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-movie-card',
  imports: [DatePipe],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {
  @Input({ required: true }) movie!: Movie;

  moviesService = inject(Movies);
  private router = inject(Router);

  viewDetail() {
    this.router.navigate(['/movie', this.movie.id]);
  }
}
