import { Component, inject, OnInit, signal } from '@angular/core';
import { Movies } from '../../services/movies';
import { Movie } from '../../models/movie';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movie-list',
  imports: [MovieCard],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  private moviesService = inject(Movies);

  movies = signal<Movie[]>([]);
  loading = signal(true);
  selectedCategory = signal<string>('popular');
  currentPage = signal<number>(1);
  totalPages = signal<number>(1);
  searchQuery = signal<string>('');

  ngOnInit() {
    this.loadMovies();
  }

  selectCategory(category: string) {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
    this.searchQuery.set('');
    this.loadMovies();
  }

  loadMovies() {
    this.loading.set(true);

    if (this.searchQuery()) {
      this.moviesService.searchMovies(this.searchQuery(), this.currentPage()).subscribe({
        next: (response) => {
          this.movies.set(response.results);
          this.totalPages.set(response.total_pages);
          this.loading.set(false);
        },
        error: (error) => {
          console.error('Error loading movies:', error);
          this.loading.set(false);
        },
      });
      return;
    }
    let request;
    switch (this.selectedCategory()) {
      case 'top_rated':
        request = this.moviesService.getTopRatedMovies(this.currentPage());
        break;
      case 'now_playing':
        request = this.moviesService.getUpcomingMovies(this.currentPage());
        break;
      case 'upcoming':
        request = this.moviesService.getUpcomingMovies(this.currentPage());
        break;
      default:
        request = this.moviesService.getPopularMovies(this.currentPage());
    }

    request.subscribe({
      next: (response) => {
        this.movies.set(response.results);
        this.totalPages.set(response.total_pages);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading movies:', error);
        this.loading.set(false);
      },
    });
  }
  onSearch(event: Event) {
    const query = (event.target as HTMLInputElement).value;
    this.searchQuery.set(query);
    this.currentPage.set(1);

    if (query.length > 2 || query.length === 0) {
      this.loadMovies();
    }
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.set(this.currentPage() + 1);
      this.loadMovies();
      window.scrollTo(0, 0);
    }
  }

  previousPage() {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1);
      this.loadMovies();
      window.scrollTo(0, 0);
    }
  }
}
