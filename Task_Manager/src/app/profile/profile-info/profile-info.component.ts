import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/authorization.service';
import { UserService } from '../../services/user.service';
import { CustomValidators } from '../../shared/validators/custom-validators';

@Component({
  selector: 'app-profile-info',
  templateUrl: './profile-info.component.html',
  styleUrls: ['./profile-info.component.css'],
  standalone: false
})
export class ProfileInfoComponent implements OnInit {
  userData = {
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: ''
  };
  message = '';
  isError = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    this.loadUserData();
  }

  loadUserData(): void {
    const currentUserRaw = localStorage.getItem('currentUser');
    const usersRaw = localStorage.getItem('users');
    if (!currentUserRaw || !usersRaw) return;

    const currentUser = JSON.parse(currentUserRaw);
    const users = JSON.parse(usersRaw);

    const match = users.find((u: any) => u.email === currentUser.email);
    if (match) {
      this.userData = {
        email: match.email,
        firstName: match.firstName || '',
        lastName: match.lastName || '',
        phone: match.phone || '',
        address: match.address || ''
      };
    }
  }

  saveProfile(): void {
    this.message = '';
    this.isError = false;

    // ✅ 1. Validate names
    if (
      !CustomValidators.isValidName(this.userData.firstName) ||
      !CustomValidators.isValidName(this.userData.lastName)
    ) {
      this.message = 'Names can only contain letters and spaces!';
      this.isError = true;
      return;
    }

    // ✅ 2. Validate phone (if provided)
    if (this.userData.phone && !CustomValidators.isValidPhone(this.userData.phone)) {
      this.message = 'Phone number must be exactly 10 digits!';
      this.isError = true;
      return;
    }

    // ✅ 3. Save logic
    const usersRaw = localStorage.getItem('users');
    if (!usersRaw) return;

    const users = JSON.parse(usersRaw);
    const idx = users.findIndex((u: any) => u.email === this.userData.email);
    if (idx !== -1) {
      users[idx] = { ...users[idx], ...this.userData };
      localStorage.setItem('users', JSON.stringify(users));

      localStorage.setItem('currentUser', JSON.stringify(users[idx]));
      this.message = 'Profile updated successfully!';
      this.isError = false;
    } else {
      this.message = 'User not found!';
      this.isError = true;
    }
  }

  // ✅ 4. Delete Account Logic
  deleteAccount(): void {
    const email = this.userData.email;

    // Prevent deleting the seeded admin
    if (email === 'Kartik@angular.com') {
      this.message = 'The default admin account cannot be deleted.';
      this.isError = true;
      return;
    }

    const confirmed = confirm('Are you sure you want to delete your account? This cannot be undone.');
    if (!confirmed) return;

    const success = this.userService.deleteUser(email);
    if (success) {
      localStorage.removeItem('currentUser');
      this.message = 'Account deleted successfully. Redirecting...';
      this.isError = false;

      setTimeout(() => {
        this.authService.logout();
        this.router.navigate(['/login']);
      }, 1500);
    } else {
      this.message = 'Error deleting account. Please try again.';
      this.isError = true;
    }
  }
}
