import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie } from '../../models/movie';
import { Movie as MovieService } from '../../services/movie';
import { Auth } from '../../services/auth';

@Component({
    imports: [RouterLink],
    selector: 'app-movies',
    styleUrl: './movies.css',
    templateUrl: './movies.html',
})
export class Movies implements OnInit {

    private movieService = inject(MovieService);
    auth = inject(Auth);

    movies = signal<Movie[]>([]);

    // Load movies when the page opens
    ngOnInit() {
        this.loadMovies();
    }

    // Get movies from the database
    loadMovies() {
        this.movieService.getMovies().subscribe({
            next: (data) => {
                this.movies.set(data);
            },
            error: (error) => {
                console.error(error);
            }
        });
    }

    // Delete a movie and refresh the list
    deleteMovie(id: string) {
        if (confirm('Are you sure you want to delete this movie?')) {
            this.movieService.deleteMovie(id).subscribe({
                next: () => {
                    this.loadMovies();
                },
                error: (error) => {
                    console.error(error);
                }
            });
        }
    }
}
