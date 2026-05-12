import { Component, signal } from '@angular/core';
import {MovieService} from '../../movie';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-movie-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './movie-form.html',
  styleUrl: './movie-form.css',
})
export class MovieForm {
  title= '';

  constructor(private movieService: MovieService) {}

  add() {
    if (!this.title.trim()) return;

    this.movieService.addMovie(this.title);
    this.title='';
  }

   

}
