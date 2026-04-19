import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LeaveService, LeaveType, LeaveBalance } from '../services/leave.service';

@Component({
  selector: 'app-apply-leave',
  templateUrl: './apply-leave.component.html',
  styleUrls: ['./apply-leave.component.scss']
})
export class ApplyLeaveComponent implements OnInit {
  leaveForm: FormGroup;
  leaveTypes: LeaveType[] = [];
  leaveBalances: LeaveBalance[] = [];
  loading = false;
  loadingBalances = true;
  minDate = new Date();

  constructor(
    private fb: FormBuilder,
    private leaveService: LeaveService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.leaveForm = this.fb.group({
      leaveTypeId: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      numberOfDays: [{ value: 0, disabled: true }],
      reason: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadLeaveTypes();
    this.loadLeaveBalances();
    
    // Calculate days when dates change
    this.leaveForm.get('startDate')?.valueChanges.subscribe(() => this.calculateDays());
    this.leaveForm.get('endDate')?.valueChanges.subscribe(() => this.calculateDays());
  }

  loadLeaveTypes(): void {
    this.leaveService.getLeaveTypes().subscribe({
      next: (types) => {
        this.leaveTypes = types;
      },
      error: (err) => {
        this.snackBar.open('Error loading leave types', 'Close', { duration: 3000 });
      }
    });
  }

  loadLeaveBalances(): void {
    this.loadingBalances = true;
    this.leaveService.getMyLeaveBalance().subscribe({
      next: (balances) => {
        this.leaveBalances = balances || [];
        this.loadingBalances = false;
      },
      error: (err) => {
        console.error('Error loading leave balances:', err);
        this.leaveBalances = [];
        this.loadingBalances = false;
      }
    });
  }

  calculateDays(): void {
    const startDate = this.leaveForm.get('startDate')?.value;
    const endDate = this.leaveForm.get('endDate')?.value;
    
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      
      this.leaveForm.patchValue({ numberOfDays: diffDays });
    }
  }

  getAvailableDays(leaveTypeId: string): number {
    const balance = this.leaveBalances.find(b => b.leaveTypeId === leaveTypeId);
    return balance ? balance.availableDays : 0;
  }

  onSubmit(): void {
    if (this.leaveForm.invalid) {
      this.snackBar.open('Please fill all required fields', 'Close', { duration: 3000 });
      return;
    }

    const formValue = this.leaveForm.getRawValue();
    const availableDays = this.getAvailableDays(formValue.leaveTypeId);
    
    if (formValue.numberOfDays > availableDays) {
      this.snackBar.open('Insufficient leave balance', 'Close', { duration: 3000 });
      return;
    }

    this.loading = true;
    this.leaveService.applyLeave(formValue).subscribe({
      next: () => {
        this.snackBar.open('Leave application submitted successfully', 'Close', { duration: 3000 });
        this.router.navigate(['/leave/my-leaves']);
      },
      error: (err) => {
        this.snackBar.open(err.error?.message || 'Error submitting leave application', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/leave/my-leaves']);
  }
}