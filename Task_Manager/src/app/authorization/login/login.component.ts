import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authorization.service';
import { CustomValidators } from '../../shared/validators/custom-validators';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) { }

  login(): void {
    this.errorMessage = '';

    // ✅ 1. Required field check
    if (!this.email.trim() || !this.password.trim()) {
      this.errorMessage = 'Email and Password are required!';
      return;
    }

    // ✅ 2. Email validation using shared validator
    if (!CustomValidators.isValidEmail(this.email)) {
      this.errorMessage = 'Please enter a valid email address!';
      return;
    }

    // ✅ 3. Basic password validation
    if (this.password.length < 4) {
      this.errorMessage = 'Password must be at least 4 characters long!';
      return;
    }

    // ✅ 4. Attempt login
    const success = this.authService.login(this.email, this.password);

    if (success) {
      const role = this.authService.getCurrentUserRole();

      // ✅ 5. Simplified lowercase-safe role check
      if ((role || '').toString().toLowerCase() === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.router.navigate(['/tasks']);
      }
    } else {
      this.errorMessage = 'Invalid email or password!';
    }
  }
}
