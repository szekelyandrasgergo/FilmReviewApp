import { Component, inject } from '@angular/core';
import { FilmService } from '../../_service/film-service';
import { Film } from '../../_model/film';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-film-create',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './film-create.html',
  styleUrl: './film-create.css'
})
export class FilmCreateComponent {
  private filmService = inject(FilmService);
  private router = inject(Router);

  newFilm: Film = { id: '', title: '', releaseYear: new Date().getFullYear(),
    director: '', genre: '' , runtime: 0};

  saveFilm(): void {
    const filmToSave = { ...this.newFilm, id: 'custom_' + Date.now() };
    this.filmService.create(filmToSave).subscribe({
      next: () => {
        this.router.navigate(['/films']);
      },
      error: (err) => console.error('Hiba a mentéskor', err)
    });
  }
}
