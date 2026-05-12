import { Component, signal } from '@angular/core';
import {MovieService} from './movie';
import {Header} from './header/header';
import {MovieForm} from './components/movie-form/movie-form';
import {MovieList} from './components/movie-list/movie-list';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MovieList,MovieForm,Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  constructor (public movieService: MovieService) {
    this.movieService.loadMovies();
  }
}
