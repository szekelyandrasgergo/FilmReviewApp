import { Film } from './film';

export interface Review {
  id?: string;
  film: Film;
  rating: number;
  comment: string;
  author: string;
}
