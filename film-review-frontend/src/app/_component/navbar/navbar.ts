import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {NavigationEnd, Router, RouterLink} from '@angular/router';
import { FilmService } from '../../_service/film-service';

import { Injectable, signal } from '@angular/core';
import {filter} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FilterService {
  searchQuery = signal<string>('');
  sortOrder = signal<string>('title_asc');
  currentPage = signal<string>('films');
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  public filterService = inject(FilterService);
  private router = inject(Router);

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      if (event.url.includes('/reviews')) {
        this.filterService.currentPage.set('reviews');
        this.filterService.sortOrder.set('author_asc');
      } else {
        this.filterService.currentPage.set('films');
        this.filterService.sortOrder.set('title_asc');
      }
      this.filterService.searchQuery.set('');
    });
  }

  onSearchChange(query: string) {
    this.filterService.searchQuery.set(query);
  }

  onSortChange(order: string) {
    this.filterService.sortOrder.set(order);
  }
}
