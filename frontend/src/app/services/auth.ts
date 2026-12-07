import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private http = inject(HttpClient);
  private api = 'http://localhost:3000/api/auth';

  // Register a new account
  register(name: string, email: string, password: string) {
    return this.http.post(this.api + '/register', {
      name, email, password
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
    return !!this.getToken();
  }

  // Remove the token when logging out
  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }
}