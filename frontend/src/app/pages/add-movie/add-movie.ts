import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Movie } from '../../models/movie';
import { Movie as MovieService } from '../../services/movie';

@Component({
    imports: [FormsModule],
    selector: 'app-add-movie',
    styleUrl: './add-movie.css',
    templateUrl: './add-movie.html',
})
export class AddMovie {

    private movieService = inject(MovieService);
    private router = inject(Router);

    movie: Movie = {
        title: '',
        genre: '',
        year: 2026,
        status: ''
    };

    saveMovie() {
        this.movieService.addMovie(this.movie).subscribe({
            next: () => {
                this.router.navigate(['/movies']);
            },
            error: () => {
                alert('Could not add movie. Make sure you are logged in.');
            }
        });
    }
}