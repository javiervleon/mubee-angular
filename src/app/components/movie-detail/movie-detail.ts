import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Movies } from '../../services/movies';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieDetail } from '../../models/movie';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-movie-detail',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetails implements OnInit {
  moviesService = inject(Movies);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  movie = signal<MovieDetail | null>(null);
  loading = signal(true);

  formattedDuration = computed(() => {
    const m = this.movie();
    if (!m || !m.runtime) return '';
    const hours = Math.floor(m.runtime / 60);
    const minutes = m.runtime % 60;
    return `${hours}h ${minutes}m`;
  });

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.loadMovieDetail(id);
  }

  loadMovieDetail(id: number) {
    this.moviesService.getMovieDetail(id).subscribe({
      next: (movie) => {
        this.movie.set(movie);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading movie detail:', error);
        this.loading.set(false);
        this.router.navigate(['/']);
      },
    });
  }

  translateStatus(status: string): string {
    const statusMap: { [key: string]: string } = {
      Rumored: 'Rumoreado',
      Planned: 'Planeado',
      'In Production': 'En Producción',
      'Post Production': 'Post Producción',
      Released: 'Lanzado',
      Canceled: 'Cancelado',
    };
    return statusMap[status] || status;
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
