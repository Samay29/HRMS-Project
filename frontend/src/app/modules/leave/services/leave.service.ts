import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface LeaveType {
  id: string;
  name: string;
  code: string;
  description: string;
  daysAllowed: number;
  isActive: boolean;
}

export interface LeaveBalance {
  id: string;
  employeeId: string;
  leaveTypeId: string;
  leaveType: LeaveType;
  year: number;
  totalDays: number;
  usedDays: number;
  pendingDays: number;
  availableDays: number;
}

export interface LeaveApplication {
  id: string;
  employeeId: string;
  leaveTypeId: string;
  leaveType: LeaveType;
  employee?: any;
  startDate: Date;
  endDate: Date;
  numberOfDays: number;
  reason: string;
  status: string;
  approvedBy?: string;
  approvedAt?: Date;
  rejectionReason?: string;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private apiUrl = 'http://localhost:3000/api/leave';

  constructor(private http: HttpClient) {}

  getLeaveTypes(): Observable<LeaveType[]> {
    return this.http.get<any>(`${this.apiUrl}/types`).pipe(map(res => res.data));
  }

  getMyLeaveBalance(): Observable<LeaveBalance[]> {
    return this.http.get<any>(`${this.apiUrl}/balance`).pipe(
      map(res => Array.isArray(res) ? res : (res.data || []))
    );
  }

  applyLeave(leaveData: any): Observable<LeaveApplication> {
    return this.http.post<any>(`${this.apiUrl}/apply`, leaveData).pipe(map(res => res.data));
  }

  getMyLeaves(): Observable<LeaveApplication[]> {
    return this.http.get<any>(`${this.apiUrl}/my-leaves`).pipe(map(res => res.data));
  }

  getPendingLeaves(): Observable<LeaveApplication[]> {
    return this.http.get<any>(`${this.apiUrl}/pending`).pipe(map(res => res.data));
  }

  getCalendarLeaves(): Observable<LeaveApplication[]> {
    return this.http.get<any>(`${this.apiUrl}/calendar`).pipe(map(res => res.data));
  }

  approveLeave(leaveId: string, data: { status: string; rejectionReason?: string }): Observable<LeaveApplication> {
    return this.http.patch<any>(`${this.apiUrl}/${leaveId}/approve`, data).pipe(map(res => res.data));
  }

  getLeaveStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats`).pipe(map(res => res.data));
  }
}