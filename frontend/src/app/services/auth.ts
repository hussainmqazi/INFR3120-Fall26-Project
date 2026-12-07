import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private http = inject(HttpClient);
  private api = 'https://movievault-d1u0.onrender.com/api/auth';
  private loggedIn = signal(!!this.getToken());

  // Register a new account
  register(username: string, email: string, password: string) {
    return this.http.post(this.api + '/register', {
      username, email, password
    });
  }

  // Log in and save the token
  login(email: string, password: string) {
    return this.http.post<{ token: string }>(
      this.api + '/login', { email, password }
    ).pipe(
      tap(response => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', response.token);
          this.loggedIn.set(true);
        }
      })
    );
  }

  // Get the saved token
  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  // Check if the user is logged in
  isLoggedIn() {
    return this.loggedIn();
  }

  // Remove the token when logging out
  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    this.loggedIn.set(false);
  }
}