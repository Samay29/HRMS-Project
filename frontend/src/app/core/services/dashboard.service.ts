import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  onLeaveEmployees: number;
  pendingApprovals: number;
  myLeaveBalance: number;
  leaveStats: { pending: number; approved: number; rejected: number };
  employeesByDepartment: { name: string; count: number }[];
  monthlyLeavesTrend: { month: string; count: number }[];
  recentActivities: any[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiUrl = `${environment.apiUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<any>(`${this.apiUrl}/stats`).pipe(
      map(res => res.data || res)
    );
  }
}
