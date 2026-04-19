import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { LeaveService, LeaveApplication } from '../services/leave.service';

@Component({
  selector: 'app-leave-approvals',
  templateUrl: './leave-approvals.component.html',
  styleUrls: ['./leave-approvals.component.scss']
})
export class LeaveApprovalsComponent implements OnInit {
  pendingLeaves: LeaveApplication[] = [];
  loading = false;

  constructor(
    private leaveService: LeaveService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadPendingLeaves();
  }

  loadPendingLeaves(): void {
    this.loading = true;
    this.leaveService.getPendingLeaves().subscribe({
      next: (leaves) => {
        this.pendingLeaves = leaves;
        this.loading = false;
      },
      error: (err) => {
        this.snackBar.open('Error loading pending leaves', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  approveLeave(leave: LeaveApplication): void {
    if (confirm(`Approve leave for ${leave.employee?.firstName} ${leave.employee?.lastName}?`)) {
      this.leaveService.approveLeave(leave.id, { status: 'Approved' }).subscribe({
        next: () => {
          this.snackBar.open('Leave approved successfully', 'Close', { duration: 3000 });
          this.loadPendingLeaves();
        },
        error: (err) => {
          this.snackBar.open('Error approving leave', 'Close', { duration: 3000 });
        }
      });
    }
  }

  rejectLeave(leave: LeaveApplication): void {
    const reason = prompt(`Reject leave for ${leave.employee?.firstName} ${leave.employee?.lastName}?\n\nEnter rejection reason:`);
    
    if (reason) {
      this.leaveService.approveLeave(leave.id, { status: 'Rejected', rejectionReason: reason }).subscribe({
        next: () => {
          this.snackBar.open('Leave rejected', 'Close', { duration: 3000 });
          this.loadPendingLeaves();
        },
        error: (err) => {
          this.snackBar.open('Error rejecting leave', 'Close', { duration: 3000 });
        }
      });
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }
}