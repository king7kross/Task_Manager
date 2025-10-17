import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authorization.service';
import { CustomValidators } from '../../shared/validators/custom-validators';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  standalone: false
})
export class RegisterComponent {
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  register(): void {
    this.errorMessage = '';
    this.successMessage = '';

    // ✅ 1. All fields required
    if (
      !this.firstName.trim() ||
      !this.lastName.trim() ||
      !this.email.trim() ||
      !this.password.trim() ||
      !this.confirmPassword.trim()
    ) {
      this.errorMessage = 'All fields are required!';
      return;
    }

    // ✅ 2. First and Last Name validation (letters + spaces only)
    if (
      !CustomValidators.isValidName(this.firstName) ||
      !CustomValidators.isValidName(this.lastName)
    ) {
      this.errorMessage = 'Names can only contain letters and spaces!';
      return;
    }

    // ✅ 3. Email validation (universal)
    if (!CustomValidators.isValidEmail(this.email)) {
      this.errorMessage = 'Please enter a valid email address!';
      return;
    }

    // ✅ 4. Password validation
    if (!CustomValidators.isStrongPassword(this.password)) {
      this.errorMessage =
        'Password must have at least 4 characters, including 1 uppercase, 1 lowercase, 1 number, and 1 special character!';
      return;
    }

    // ✅ 5. Confirm Password match
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match!';
      return;
    }

    // ✅ 6. Duplicate email check
    const usersData = localStorage.getItem('users');
    const users = usersData ? JSON.parse(usersData) : [];
    const existingUser = users.find(
      (u: any) => u.email.toLowerCase() === this.email.toLowerCase()
    );
    if (existingUser) {
      this.errorMessage = 'Email already registered!';
      return;
    }

    // ✅ 7. Register user
    const registered = this.authService.register(
      this.email,
      this.password,
      this.firstName,
      this.lastName
    );

    if (registered) {
      this.successMessage = 'Registration successful! Redirecting to login...';
      setTimeout(() => this.router.navigate(['/login']), 1500);
    } else {
      this.errorMessage = 'Something went wrong. Please try again.';
    }
  }
}
