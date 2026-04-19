import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsersService } from '../../../core/services/users.service';
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-create-user-dialog',
  templateUrl: './create-user-dialog.component.html',
  styleUrls: ['./create-user-dialog.component.css']
})
export class CreateUserDialogComponent implements OnInit {
  form: FormGroup;
  employees: any[] = [];
  roles: any[] = [];
  loading = false;
  saving = false;

  constructor(
    public dialogRef: MatDialogRef<CreateUserDialogComponent>,
    private fb: FormBuilder,
    private usersService: UsersService,
    private employeeService: EmployeeService,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      employeeId: [null, Validators.required],
      username: ['', [Validators.required, Validators.minLength(3)]],
      roleIds: [[]]
    });
  }

  ngOnInit(): void {
    this.loading = true;
    this.employeeService.getAll().subscribe(employees => { this.employees = employees; });
    this.usersService.getAllRoles().subscribe(roles => {
      this.roles = roles;
      this.loading = false;
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.saving = true;
    this.usersService.createUserForEmployee(this.form.value).subscribe({
      next: (res) => {
        this.snackBar.open(`User created! Temp password: ${res.tempPassword}`, 'Dismiss', { duration: 10000 });
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.snackBar.open(err?.error?.message || 'Failed to create user', 'Close', { duration: 4000 });
        this.saving = false;
      }
    });
  }
}
