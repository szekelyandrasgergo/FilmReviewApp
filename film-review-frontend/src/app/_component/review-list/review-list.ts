import {Component, OnInit, inject, ChangeDetectorRef, computed, signal } from '@angular/core';
import { ReviewService } from '../../_service/review-service';
import { FilmService } from '../../_service/film-service';
import { Review } from '../../_model/review';
import { Film } from '../../_model/film';
import { FormsModule } from '@angular/forms';
import { FilterService } from '../navbar/navbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-review-list',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './review-list.html',
  styleUrl: './review-list.css'
})
export class ReviewListComponent implements OnInit {
  private reviewService = inject(ReviewService);
  private filmService = inject(FilmService);
  private filterService = inject(FilterService);
  private cdr = inject(ChangeDetectorRef);

  reviews = signal<Review[]>([]);
  films: Film[] = [];

  filteredAndSortedReviews = computed(() => {
    let result = [...this.reviews()];
    const query = this.filterService.searchQuery().toLowerCase();
    const sort = this.filterService.sortOrder();

    if (query) {
      result = result.filter(r => r.author.toLowerCase().startsWith(query));
    }

    if (sort === 'author_asc') result.sort
    ((a, b) => a.author.localeCompare(b.author));
    else if (sort === 'author_desc') result.sort
    ((a, b) => b.author.localeCompare(a.author));
    else if (sort === 'rating_desc') result.sort
    ((a, b) => b.rating - a.rating);
    else if (sort === 'rating_asc') result.sort
    ((a, b) => a.rating - b.rating);
    else if (sort === 'length_desc') result.sort
    ((a, b) => b.comment.length - a.comment.length);
    else if (sort === 'length_asc') result.
    sort((a, b) => a.comment.length - b.comment.length);

    return result;
  });

  newReview: any = {
    filmId: '',
    rating: 5,
    comment: '',
    author: ''
  };

  editingReviewId: string | null = null;

  ngOnInit(): void {
    this.loadReviews();
    this.loadFilms();
  }

  loadReviews(): void {
    this.reviewService.getAll().subscribe(data => {
      this.reviews.set([...data]);
      this.cdr.detectChanges();
    });
  }

  loadFilms(): void {
    this.filmService.getAll().subscribe(data => {
      this.films = data;
    });
  }

  saveReview(): void {
    if (!this.newReview.filmId) {
      alert('Válassz ki egy filmet!');
      return;
    }

    const selectedFilm =
      this.films.find(f => f.id === this.newReview.filmId);

    const reviewToSave: Review = {
      film: selectedFilm!,
      rating: this.newReview.rating,
      comment: this.newReview.comment,
      author: this.newReview.author
    };

    if (this.editingReviewId) {
      this.reviewService.update(this.editingReviewId, reviewToSave).subscribe({
        next: () => {
          this.loadReviews();
          this.resetForm();
        },
        error: (err) => console.error('Hiba a módosításkor', err)
      });
    } else {
      this.reviewService.create(reviewToSave).subscribe({
        next: () => {
          this.loadReviews();
          this.resetForm();
        },
        error: (err) => console.error('Hiba a mentéskor', err)
      });
    }
  }

  editReview(review: Review): void {
    this.newReview = {
      filmId: review.film.id,
      rating: review.rating,
      comment: review.comment,
      author: review.author
    };
    this.editingReviewId = review.id!;
  }

  deleteReview(id: string): void {
    if (confirm('Biztosan törölni szeretnéd ezt az értékelést?')) {
      this.reviewService.delete(id).subscribe({
        next: () => this.loadReviews(),
        error: (err) => console.error('Hiba a törléskor', err)
      });
    }
  }

  resetForm(): void {
    this.newReview = { filmId: '', rating: 5, comment: '', author: '' };
    this.editingReviewId = null;
  }
}
