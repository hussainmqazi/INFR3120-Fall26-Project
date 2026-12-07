import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../models/movie';

@Component({
    imports: [FormsModule],
    selector: 'app-edit-movie',
    styleUrl: './edit-movie.css',
    templateUrl: './edit-movie.html',
})
export class EditMovie {
    movie: Movie = {
        title: '',
        genre: '',
        year: 2026,
        status: ''
    };
}