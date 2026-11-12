import { Routes } from '@angular/router';
import { FilmListComponent } from './_component/film-list/film-list';
import { ReviewListComponent } from './_component/review-list/review-list';
import { FilmCreateComponent } from './_component/film-create/film-create';

export const routes: Routes = [
  { path: '', redirectTo: '/films', pathMatch: 'full' },
  { path: 'films', component: FilmListComponent },
  { path: 'films/new', component: FilmCreateComponent },
  { path: 'reviews', component: ReviewListComponent },
];
