import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Movies } from './pages/movies/movies';
import { AddMovie } from './pages/add-movie/add-movie';
import { EditMovie } from './pages/edit-movie/edit-movie';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'movies', component: Movies },
    { path: 'movies/add', component: AddMovie },
    { path: 'movies/edit/:id', component: EditMovie },
    { path: 'login', component: Login },
    { path: 'register', component: Register }
];