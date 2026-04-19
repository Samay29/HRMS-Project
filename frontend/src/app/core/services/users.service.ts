import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface User {
  id: string;
  username: string;
  employeeId: string;
  isActive: boolean;
  roles: any[];
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => Array.isArray(res) ? res : (res.data || []))
    );
  }

  getAllRoles(): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/roles`).pipe(
      map(res => Array.isArray(res) ? res : (res.data || []))
    );
  }

  createUserForEmployee(payload: { employeeId: string; username: string; roleIds?: string[] }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/employee`, payload).pipe(
      map(res => res.data || res)
    );
  }

  assignRoles(userId: string, roleIds: string[]): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${userId}/roles`, { roleIds }).pipe(
      map(res => res.data || res)
    );
  }

  resetPassword(userId: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${userId}/reset-password`, {}).pipe(
      map(res => res.data || res)
    );
  }
}
