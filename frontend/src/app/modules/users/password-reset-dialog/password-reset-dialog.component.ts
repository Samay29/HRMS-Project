import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsersService, User } from '../../../core/services/users.service';

@Component({
  selector: 'app-password-reset-dialog',
  templateUrl: './password-reset-dialog.component.html',
  styleUrls: ['./password-reset-dialog.component.css']
})
export class PasswordResetDialogComponent {
  user: User;
  processing = false;
  newPassword: string | null = null;

  constructor(
    public dialogRef: MatDialogRef<PasswordResetDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { user: User },
    private usersService: UsersService,
    private snackBar: MatSnackBar
  ) {
    this.user = data.user;
  }

  resetPassword(): void {
    this.processing = true;
    this.usersService.resetPassword(this.user.id).subscribe({
      next: (res) => {
        this.newPassword = res.tempPassword;
        this.processing = false;
        this.snackBar.open('Password reset successfully', 'Close', { duration: 3000 });
      },
      error: () => {
        this.snackBar.open('Failed to reset password', 'Close', { duration: 3000 });
        this.processing = false;
      }
    });
  }
}
