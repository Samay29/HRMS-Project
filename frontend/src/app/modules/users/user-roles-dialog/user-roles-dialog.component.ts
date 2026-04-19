import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsersService, User } from '../../../core/services/users.service';

@Component({
  selector: 'app-user-roles-dialog',
  templateUrl: './user-roles-dialog.component.html',
  styleUrls: ['./user-roles-dialog.component.css']
})
export class UserRolesDialogComponent implements OnInit {
  user: User;
  roles: any[] = [];
  selectedRoleIds: string[] = [];
  loading = true;
  saving = false;

  constructor(
    public dialogRef: MatDialogRef<UserRolesDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { user: User },
    private usersService: UsersService,
    private snackBar: MatSnackBar
  ) {
    this.user = data.user;
    this.selectedRoleIds = this.user.roles ? this.user.roles.map(r => r.id) : [];
  }

  ngOnInit(): void {
    this.usersService.getAllRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
        this.loading = false;
      },
      error: () => {
        this.snackBar.open('Failed to load roles', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  save(): void {
    this.saving = true;
    this.usersService.assignRoles(this.user.id, this.selectedRoleIds).subscribe({
      next: () => {
        this.snackBar.open('Roles updated successfully', 'Close', { duration: 3000 });
        this.dialogRef.close(true);
      },
      error: () => {
        this.snackBar.open('Failed to assign roles', 'Close', { duration: 3000 });
        this.saving = false;
      }
    });
  }
}
