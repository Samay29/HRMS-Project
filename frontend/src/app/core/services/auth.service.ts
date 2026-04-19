import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

interface LoginResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    user: any;
    access_token: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    try {
      const userStr = localStorage.getItem('hrms_user');
      if (userStr && userStr !== 'undefined' && userStr !== 'null') {
        const user = JSON.parse(userStr);
        this.currentUserSubject.next(user);
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      localStorage.removeItem('hrms_user');
      localStorage.removeItem('hrms_token');
    }
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, { username, password })
      .pipe(
        tap(response => {
          // Extract token and user from nested data object
          const token = response.data.access_token;
          const user = response.data.user;
          
          console.log('Login response:', response);
          console.log('Saving token:', token);
          console.log('Saving user:', user);
          
          if (token && user) {
            localStorage.setItem('hrms_token', token);
            localStorage.setItem('hrms_user', JSON.stringify(user));
            this.currentUserSubject.next(user);
          } else {
            console.error('Invalid login response - missing token or user');
          }
        })
      );
  }

  logout(): void {
    localStorage.removeItem('hrms_token');
    localStorage.removeItem('hrms_user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('hrms_token');
    return !!token && token !== 'undefined' && token !== 'null';
  }

  getUser(): any {
    return this.currentUserSubject.value;
  }
}