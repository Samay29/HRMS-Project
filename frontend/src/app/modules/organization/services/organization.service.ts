import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Department { id?: string; name: string; code: string; description?: string; head?: any; }
export interface Team { id?: string; name: string; department?: Department; lead?: any; departmentId?: string; }
export interface Position { id?: string; title: string; level: number; department?: Department; departmentId?: string; }

@Injectable({ providedIn: 'root' })
export class OrganizationService {
  private apiUrl = 'http://localhost:3000/api/organization';

  constructor(private http: HttpClient) {}

  getDepartments(): Observable<Department[]> { return this.http.get<any>(`${this.apiUrl}/departments`).pipe(map(res => res.data || res)); }
  createDepartment(data: Partial<Department>): Observable<Department> { return this.http.post<any>(`${this.apiUrl}/departments`, data).pipe(map(res => res.data || res)); }
  deleteDepartment(id: string): Observable<any> { return this.http.delete<any>(`${this.apiUrl}/departments/${id}`); }

  getTeams(): Observable<Team[]> { return this.http.get<any>(`${this.apiUrl}/teams`).pipe(map(res => res.data || res)); }
  createTeam(data: Partial<Team>): Observable<Team> { return this.http.post<any>(`${this.apiUrl}/teams`, data).pipe(map(res => res.data || res)); }
  deleteTeam(id: string): Observable<any> { return this.http.delete<any>(`${this.apiUrl}/teams/${id}`); }

  getPositions(): Observable<Position[]> { return this.http.get<any>(`${this.apiUrl}/positions`).pipe(map(res => res.data || res)); }
  createPosition(data: Partial<Position>): Observable<Position> { return this.http.post<any>(`${this.apiUrl}/positions`, data).pipe(map(res => res.data || res)); }
  deletePosition(id: string): Observable<any> { return this.http.delete<any>(`${this.apiUrl}/positions/${id}`); }

  getOrgChart(): Observable<any> { return this.http.get<any>(`${this.apiUrl}/chart`).pipe(map(res => res.data || res)); }
}
