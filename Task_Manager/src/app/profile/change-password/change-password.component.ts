import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { CustomValidators } from '../../shared/validators/custom-validators';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css'],
  standalone: false
})
export class ChangePasswordComponent {
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  message = '';
  isError = false;

  constructor(private userService: UserService) { }

  changePassword(): void {
    this.message = '';
    this.isError = false;

    // ✅ 1. Password strength validation
    if (!CustomValidators.isStrongPassword(this.newPassword)) {
      this.message =
        'Password must have at least 4 characters, including 1 uppercase, 1 lowercase, 1 number, and 1 special character!';
      this.isError = true;
      return;
    }

    // ✅ 2. Confirm password check
    if (this.newPassword !== this.confirmPassword) {
      this.message = 'New passwords do not match!';
      this.isError = true;
      return;
    }

    // ✅ 3. Call service
    const success = this.userService.changePassword(
      this.currentPassword,
      this.newPassword
    );

    if (success) {
      this.message = 'Password changed successfully!';
      this.isError = false;
      this.currentPassword = this.newPassword = this.confirmPassword = '';
    } else {
      this.message = 'Current password is incorrect!';
      this.isError = true;
    }
  }
}
