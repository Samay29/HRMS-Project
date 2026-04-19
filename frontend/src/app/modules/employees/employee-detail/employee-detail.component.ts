import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.scss']
})
export class EmployeeDetailComponent implements OnInit {
  employee: any = null;
  loading = true;
  employeeId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.employeeId = this.route.snapshot.paramMap.get('id') || '';
    if (this.employeeId) {
      this.loadEmployee();
    }
  }

  loadEmployee(): void {
    this.loading = true;
    this.employeeService.getById(this.employeeId).subscribe({
      next: (employee) => {
        this.employee = employee;
        this.loading = false;
      },
      error: (err) => {
        this.snackBar.open('Error loading employee', 'Close', { duration: 3000 });
        this.loading = false;
        this.router.navigate(['/employees']);
      }
    });
  }

  editEmployee(): void {
    this.router.navigate(['/employees', this.employeeId, 'edit']);
  }

  deleteEmployee(): void {
    if (confirm(`Are you sure you want to delete ${this.employee.firstName} ${this.employee.lastName}?`)) {
      this.employeeService.delete(this.employeeId).subscribe({
        next: () => {
          this.snackBar.open('Employee deleted successfully', 'Close', { duration: 3000 });
          this.router.navigate(['/employees']);
        },
        error: (err) => {
          this.snackBar.open('Error deleting employee', 'Close', { duration: 3000 });
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/employees']);
  }

  getStatusColor(): string {
    const statusColors: any = {
      'Active': 'green',
      'Inactive': 'gray',
      'On Leave': 'orange',
      'Terminated': 'red'
    };
    return statusColors[this.employee?.status] || 'gray';
  }
}