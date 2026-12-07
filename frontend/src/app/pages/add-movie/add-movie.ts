import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../models/movie';

@Component({
    imports: [FormsModule],
    selector: 'app-add-movie',
    styleUrl: './add-movie.css',
    templateUrl: './add-movie.html',
})
export class AddMovie {
    movie: Movie = {
        title: '',
        genre: '',
        year: 2026,
        status: ''
    };
}