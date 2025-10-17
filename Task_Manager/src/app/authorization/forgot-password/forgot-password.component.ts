import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authorization.service';
import { CustomValidators } from '../../shared/validators/custom-validators';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css'],
  standalone: false
})
export class ForgotPasswordComponent {
  email = '';
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  message = '';
  isError = false;

  constructor(private authService: AuthService, private router: Router) { }

  changePassword(): void {
    this.message = '';
    this.isError = false;

    // ✅ 1. Check for empty fields
    if (
      !this.email.trim() ||
      !this.currentPassword.trim() ||
      !this.newPassword.trim() ||
      !this.confirmPassword.trim()
    ) {
      this.message = 'All fields are required!';
      this.isError = true;
      return;
    }

    // ✅ 2. Email validation
    if (!CustomValidators.isValidEmail(this.email)) {
      this.message = 'Please enter a valid email address!';
      this.isError = true;
      return;
    }

    // ✅ 3. Password strength validation
    if (!CustomValidators.isStrongPassword(this.newPassword)) {
      this.message =
        'New password must have at least 4 characters, including 1 uppercase, 1 lowercase, 1 number, and 1 special character!';
      this.isError = true;
      return;
    }

    // ✅ 4. Confirm password match
    if (this.newPassword !== this.confirmPassword) {
      this.message = 'New passwords do not match!';
      this.isError = true;
      return;
    }

    // ✅ 5. Attempt reset
    const ok = this.authService.resetPasswordByEmail(
      this.email,
      this.currentPassword,
      this.newPassword
    );

    if (ok) {
      this.message = 'Password changed successfully! Redirecting to login...';
      this.isError = false;
      setTimeout(() => this.router.navigate(['/login']), 1200);
    } else {
      this.message = 'Email or current password is incorrect!';
      this.isError = true;
    }
  }
}
