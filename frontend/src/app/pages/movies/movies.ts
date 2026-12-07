import { Component } from '@angular/core';
import { Movie } from '../../models/movie';

@Component({
    imports: [],
    selector: 'app-movies',
    styleUrl: './movies.css',
    templateUrl: './movies.html',
})
export class Movies {
    movies: Movie[] = [];
}