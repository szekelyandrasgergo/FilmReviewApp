import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FilmService } from '../../_service/film-service';
import { GenreStatResult } from '../../_model/genre-stat-result';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {Film} from '../../_model/film';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private filmService = inject(FilmService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  groupedStats: {
    mainGenre: string,
    totalCount: number,
    averageRating: number,
    totalRuntime: number,
    subGenres: { genre: string, count: number, percentage: number, color: string }[]
  }[] = [];

  mainStats: any[] = [];
  selectedStatType: string = 'count';

  colorPalette: string[] = [
    '#e6194B', '#3cb44b', '#ffe119', '#4363d8', '#f58231',
    '#911eb4', '#42d4f4', '#f032e6', '#bfef45', '#fabed4',
    '#469990', '#dcbeff', '#9A6324', '#fffac8', '#800000'
  ];

  expandedGenre: string | null = null;
  allFilms: Film[] = [];

  ngOnInit(): void {
    this.filmService.getAll().subscribe(films => {
      this.allFilms = films;

      this.filmService.getGenreStats().subscribe(data => {
        const validStats = data.filter(stat => stat.count > 0);
        this.groupStats(validStats);
        this.cdr.detectChanges();
      });
    });
  }

  navigateToFilms(genre: string): void {
    this.router.navigate(['/films'], { queryParams: { genre: genre } });
  }

  toggleGenre(genre: string): void {
    this.expandedGenre = this.expandedGenre === genre ? null : genre;
  }

  groupStats(stats: GenreStatResult[]): void {
    const mainGenres = ['Drama', 'Comedy', 'Action', 'Crime', 'Thriller', 'Romance', 'Adventure', 'Science Fiction', 'Animation', 'Fantasy', 'Horror', 'Family'];

    this.groupedStats = mainGenres.map(main => {
      const related = stats.filter(s => s.genre.includes(main));
      if (related.length === 0) return null;

      const totalCount = related.reduce((sum, s) => sum + s.count, 0);

      let totalRatingScore = 0;
      let totalRuntime = 0;
      related.forEach(s => {
        if (s.averageRating) totalRatingScore += s.averageRating * s.count;
        if (s.averageRuntime) totalRuntime += s.averageRuntime * s.count;
      });
      const averageRating = totalRatingScore / totalCount;

      const sorted = related
        .map(s => ({ genre: s.genre, count: s.count }))
        .sort((a, b) => b.count - a.count);

      const top6 = sorted.slice(0, 6);
      const rest = sorted.slice(6);

      let subGenres = top6.map((s, index) => ({
        genre: s.genre,
        count: s.count,
        percentage: (s.count / totalCount) * 100,
        color: this.colorPalette[index % this.colorPalette.length]
      }));

      if (rest.length > 0) {
        const restCount = rest.reduce((sum, s) => sum + s.count, 0);
        subGenres.push({
          genre: 'Egyéb alműfajok',
          count: restCount,
          percentage: (restCount / totalCount) * 100,
          color: '#6c757d'
        });
      }

      return { mainGenre: main, totalCount, averageRating, totalRuntime, subGenres };
    }).filter(g => g !== null) as any[];

    this.updateMainStats();
  }

  updateMainStats(): void {
    let sorted = [...this.groupedStats];

    if (this.selectedStatType === 'count') {
      sorted.sort((a, b) => b.totalCount - a.totalCount);
    } else if (this.selectedStatType === 'rating') {
      sorted.sort((a, b) => b.averageRating - a.averageRating);
    } else if (this.selectedStatType === 'runtime') {
      sorted.sort((a, b) => b.totalRuntime - a.totalRuntime);
    }

    this.mainStats = sorted;
  }

  onStatTypeChange(): void {
    this.updateMainStats();
  }

  getBarWidth(stat: any): number {
    if (this.selectedStatType === 'rating') {
      return (stat.averageRating / 10) * 100;
    }

    if (this.mainStats.length === 0) return 0;

    let maxVal = 0;
    if (this.selectedStatType === 'count') maxVal = this.mainStats[0].totalCount;
    else if (this.selectedStatType === 'rating') maxVal = this.mainStats[0].averageRating;
    else if (this.selectedStatType === 'runtime') maxVal = this.mainStats[0].totalRuntime;

    let currentVal = 0;
    if (this.selectedStatType === 'count') currentVal = stat.totalCount;
    else if (this.selectedStatType === 'rating') currentVal = stat.averageRating;
    else if (this.selectedStatType === 'runtime') currentVal = stat.totalRuntime;

    return maxVal > 0 ? (currentVal / maxVal) * 100 : 0;
  }

  getConicGradient(subGenres: any[]): string {
    let gradient = '';
    let currentAngle = 0;

    for (const sub of subGenres) {
      const angle = (sub.percentage / 100) * 360;
      gradient += `${sub.color} ${currentAngle}deg ${currentAngle + angle}deg, `;
      currentAngle += angle;
    }

    return `conic-gradient(${gradient.slice(0, -2)})`;
  }

  getTopFilmForGenre(genre: string): Film | null {
    if (!this.allFilms || this.allFilms.length === 0) return null;

    const genreFilms = this.allFilms.filter(f => f.genre && f.genre.includes(genre));

    if (genreFilms.length === 0) return null;

    return genreFilms.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0))[0];
  }
}
