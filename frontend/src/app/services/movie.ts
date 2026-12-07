import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Movie as MovieData } from '../models/movie';

@Injectable({
    providedIn: 'root'
})
export class Movie {

    private http = inject(HttpClient);
    private api = 'https://movievault-d1u0.onrender.com/api/movies';

    getMovies() {
        return this.http.get<MovieData[]>(this.api);
    }

    addMovie(movie: MovieData) {
        return this.http.post<MovieData>(this.api, movie);
    }

    updateMovie(id: string, movie: MovieData) {
        return this.http.put<MovieData>(this.api + '/' + id, movie);
    }

    deleteMovie(id: string) {
        return this.http.delete(this.api + '/' + id);
    }
}