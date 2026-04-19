import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LeaveApplication, LeaveType } from '../models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private apiUrl = 'http://localhost:3000/api/leave';

  constructor(private http: HttpClient) {}

  getLeaveTypes(): Observable<LeaveType[]> {
    return this.http.get<LeaveType[]>(`/types`);
  }

  applyLeave(application: Partial<LeaveApplication>): Observable<LeaveApplication> {
    return this.http.post<LeaveApplication>(`/apply`, application);
  }

  getMyLeaves(): Observable<LeaveApplication[]> {
    return this.http.get<LeaveApplication[]>(`/my-leaves`);
  }

  getPendingApprovals(): Observable<LeaveApplication[]> {
    return this.http.get<LeaveApplication[]>(`/pending-approvals`);
  }

  approveLeave(id: string): Observable<void> {
    return this.http.post<void>(`/approve/`, {});
  }

  rejectLeave(id: string, reason: string): Observable<void> {
    return this.http.post<void>(`/reject/`, { reason });
  }
}
