import { Injectable, signal, computed} from '@angular/core';
import {Movie} from './movie.model';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MovieService {

  private baseUrl='http://localhost:5085/movies'; 

  movies=signal<Movie[]>([]);
  search=signal(' ');
  sort=signal<'title' | 'rating'>('title');

  constructor(private http: HttpClient) {}

  loadMovies() {
    this.http.get<Movie[]>(this.baseUrl).subscribe(data => this.movies.set(data));
 }

  filteredMovies=computed(() => {
    let list=this.movies();

    const term=this.search().toLowerCase();
    list=list.filter(m=>m.title.toLowerCase().includes(term));

    return [...list].sort((a,b)=>{
      if (this.sort()==='title') {
        return a.title.localeCompare(b.title);
      }
      return b.rating - a.rating;
    });
  });
  

  addMovie(title: string) {
    const newMovie={title, rating: 0, imageUrl: '', description: '',};

    this.http.post<Movie>(this.baseUrl,newMovie).subscribe(movie => { this.movies.update(m => [...m,movie])});
  }
  onDelete(id: string) {
    this.http.delete(`${this.baseUrl}/${id}`).subscribe(() =>
                    {this.movies.update(movies => movies.filter(m => m.id !== id));
                    });
      }

  updateRating(id: string, rating: number) {
    this.http.put(`${this.baseUrl}/${id}?rating=${rating}`, {}).subscribe(() =>
                  {this.movies.update(movies => movies.map(m => m.id===id ? {...m, rating}:m));

                  });
  }
}
 






