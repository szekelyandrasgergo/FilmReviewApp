import { Component, OnInit, inject, ChangeDetectorRef, computed, signal, effect } from '@angular/core';
import { DecimalPipe, CommonModule } from '@angular/common';
import { FilmService } from '../../_service/film-service';
import { ReviewService } from '../../_service/review-service';
import { Film } from '../../_model/film';
import { Review } from '../../_model/review';
import { FormsModule } from '@angular/forms';
import { FilterService } from '../navbar/navbar';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-film-list',
  standalone: true,
  imports: [FormsModule, DecimalPipe, CommonModule],
  templateUrl: './film-list.html',
  styleUrl: './film-list.css'
})
export class FilmListComponent implements OnInit {
  private filmService = inject(FilmService);
  private reviewService = inject(ReviewService);
  private filterService = inject(FilterService);
  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute);

  films = signal<Film[]>([]);

  filteredAndSortedFilms = computed(() => {
    let result = [...this.films()];
    const query = this.filterService.searchQuery().toLowerCase();
    const sort = this.filterService.sortOrder();

    if (query) {
      result = result.filter(f => f.title.toLowerCase().startsWith(query)
      || f.genre.toLowerCase().includes(query));
    }

    if (sort === 'title_asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'title_desc') {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  });

  editingFilmId: string | null = null;
  editFilmData: any = { title: '', releaseYear: 0, director: '', genre: '', runtime: 0 };

  expandedFilmId: string | null = null;
  filmReviews: { [filmId: string]: Review[] } = {};
  newCommentAuthor: { [filmId: string]: string } = {};
  newCommentRating: { [filmId: string]: number } = {};
  newCommentText: { [filmId: string]: string } = {};
  editingReviewId: string | null = null;
  editReviewData: any = { author: '', rating: 5, comment: '' };

  constructor() {
    effect(() => {
      const sort = this.filterService.sortOrder();

      if (sort === 'rating_desc') {
        this.filmService.getTopRated().subscribe(data => {
          this.films.set(data);
          this.cdr.detectChanges();
        });
      } else if (sort === 'rating_asc') {
        this.filmService.getWorstRated().subscribe(data => {
          this.films.set(data);
          this.cdr.detectChanges();
        });
      } else if (sort === 'runtime_asc') {
        this.filmService.getShortest().subscribe(data => {
          this.films.set(data);
          this.cdr.detectChanges();
        });
      } else if (sort === 'runtime_desc') {
        this.filmService.getLongest().subscribe(data => {
          this.films.set(data);
          this.cdr.detectChanges();
        });
      } else {
        this.loadFilms();
      }
    }, { allowSignalWrites: true });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const genre = params['genre'];
      if (genre) {
        this.filterService.searchQuery.set(genre);
      } else {
        this.filterService.searchQuery.set('');
      }
    });

    this.loadFilms();
  }

  loadFilms(): void {
    this.filmService.getAll().subscribe(data => {
      this.films.set([...data]);
      this.cdr.detectChanges();
    });
  }

  deleteFilm(id: string): void {
    if (confirm('Biztosan törölni szeretnéd ezt a filmet?')) {
      this.filmService.delete(id).subscribe({
        next: () => {
          const sort = this.filterService.sortOrder();
          if (sort === 'rating_desc') {
            this.filmService.getTopRated().subscribe(data => this.films.set(data));
          } else if (sort === 'rating_asc') {
            this.filmService.getWorstRated().subscribe(data => this.films.set(data));
          } else {
            this.loadFilms();
          }
        },
        error: () => alert('Nem sikerült a törlés. Lehet, hogy vannak hozzá tartozó review-k!')
      });
    }
  }

  startEditFilm(film: Film): void {
    this.editingFilmId = film.id;
    this.editFilmData = {
      title: film.title,
      releaseYear: film.releaseYear,
      director: film.director,
      genre: film.genre,
      runtime: film.runtime
    };
  }

  saveEditFilm(id: string): void {
    this.filmService.update(id, this.editFilmData).subscribe(() => {
      this.editingFilmId = null;
      this.loadFilms();
    });
  }

  cancelEditFilm(): void {
    this.editingFilmId = null;
  }

  toggleFilm(filmId: string): void {
    if (this.expandedFilmId === filmId) {
      this.expandedFilmId = null;
    } else {
      this.expandedFilmId = filmId;
      if (!this.filmReviews[filmId]) {
        this.reviewService.getAll().subscribe(allReviews => {
          this.filmReviews[filmId] = allReviews.filter(r => r.film && r.film.id === filmId);
          this.cdr.detectChanges();
        });
      }
    }
  }

  addComment(film: Film): void {
    const author = this.newCommentAuthor[film.id];
    const rating = this.newCommentRating[film.id];
    const text = this.newCommentText[film.id];

    if (!author || !text || !rating) {
      alert('Kérlek tölts ki minden mezőt a hozzászólásnál!');
      return;
    }

    const newReview: Review = { film: film, author: author, rating: rating, comment: text };

    this.reviewService.create(newReview).subscribe(() => {
      this.reviewService.getAll().subscribe(allReviews => {
        this.filmReviews[film.id] = allReviews.filter(r => r.film && r.film.id === film.id);
        this.newCommentAuthor[film.id] = '';
        this.newCommentText[film.id] = '';
        this.newCommentRating[film.id] = 5;
        this.cdr.detectChanges();
      });
    });
  }

  startEditComment(review: Review): void {
    this.editingReviewId = review.id!;
    this.editReviewData = { author: review.author, rating: review.rating, comment: review.comment };
  }

  saveEditComment(filmId: string): void {
    if (!this.editingReviewId) return;
    const originalReview = this.filmReviews[filmId].find(r => r.id === this.editingReviewId);
    if (!originalReview) return;

    const updatedReview: Review = {
      film: originalReview.film,
      author: this.editReviewData.author,
      rating: this.editReviewData.rating,
      comment: this.editReviewData.comment
    };

    this.reviewService.update(this.editingReviewId, updatedReview).subscribe(() => {
      this.editingReviewId = null;
      this.toggleFilm(filmId);
      this.toggleFilm(filmId);
    });
  }

  deleteComment(reviewId: string, filmId: string): void {
    if (confirm('Biztosan törlöd ezt a hozzászólást?')) {
      this.reviewService.delete(reviewId).subscribe(() => {
        this.filmReviews[filmId] = this.filmReviews[filmId].filter(r => r.id !== reviewId);
        this.cdr.detectChanges();
      });
    }
  }
}
