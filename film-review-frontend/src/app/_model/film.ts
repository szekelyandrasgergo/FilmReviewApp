export interface Film {
  id: string;
  title: string;
  releaseYear: number;
  director: string;
  genre: string;
  runtime: number;
  averageRating?: number;
}
