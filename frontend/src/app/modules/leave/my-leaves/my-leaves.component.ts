import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LeaveService, LeaveApplication } from '../services/leave.service';

@Component({
  selector: 'app-my-leaves',
  templateUrl: './my-leaves.component.html',
  styleUrls: ['./my-leaves.component.scss']
})
export class MyLeavesComponent implements OnInit {
  displayedColumns: string[] = ['leaveType', 'startDate', 'endDate', 'numberOfDays', 'reason', 'status', 'actions'];
  dataSource: MatTableDataSource<LeaveApplication>;
  loading = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private leaveService: LeaveService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.dataSource = new MatTableDataSource<LeaveApplication>([]);
  }

  ngOnInit(): void {
    this.loadMyLeaves();
  }

  loadMyLeaves(): void {
    this.loading = true;
    this.leaveService.getMyLeaves().subscribe({
      next: (leaves) => {
        this.dataSource.data = leaves;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.loading = false;
      },
      error: (err) => {
        this.snackBar.open('Error loading leaves', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  applyLeave(): void {
    this.router.navigate(['/leave/apply']);
  }

  viewCalendar(): void {
    this.router.navigate(['/leave/calendar']);
  }

  getStatusClass(status: string): string {
    const statusMap: any = {
      'Pending': 'status-pending',
      'Approved': 'status-approved',
      'Rejected': 'status-rejected',
      'Cancelled': 'status-cancelled'
    };
    return statusMap[status] || '';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }
}