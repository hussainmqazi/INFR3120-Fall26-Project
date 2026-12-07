import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Movies } from './pages/movies/movies';
import { AddMovie } from './pages/add-movie/add-movie';
import { EditMovie } from './pages/edit-movie/edit-movie';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'movies', component: Movies },

    // Protect pages that require login
    { path: 'movies/add', component: AddMovie, canActivate: [authGuard] },
    { path: 'movies/edit/:id', component: EditMovie, canActivate: [authGuard] },

    { path: 'login', component: Login },
    { path: 'register', component: Register }
];