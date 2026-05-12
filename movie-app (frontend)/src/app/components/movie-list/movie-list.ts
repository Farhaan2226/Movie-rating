import { Component } from '@angular/core';
import {MovieService} from '../../movie';
import {Rating} from '../rating/rating';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [Rating],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {
  constructor (public movieService: MovieService) {}

  onRatingChange(movie: any, value: number) {
      console.log("CLICK WORKING:", value);
      this.movieService.updateRating(movie.id!, value);
    }

  delete(id: string) {
    this.movieService.onDelete(id);

  }

 
}
