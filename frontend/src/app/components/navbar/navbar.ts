import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {

  auth = inject(Auth);
  private router = inject(Router);

  // Log out and return to the homepage
  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}