import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { UserCredential } from '../../../models/user.model';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {

  users: UserCredential[] = [];

  loading = false;
  error = '';
  success = '';

  constructor(
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  // ─────────────────────────────────────────
  // LOAD USERS
  // ─────────────────────────────────────────

  loadUsers(): void {

    this.loading = true;
    this.error = '';

    this.authService.getAllUsers().subscribe({

      next: (data) => {

        this.users = data;
        this.loading = false;
      },

      error: () => {

        this.loading = false;
        this.error = 'Failed to load users.';
      }
    });
  }

  // ─────────────────────────────────────────
  // MAKE ADMIN
  // ─────────────────────────────────────────

  makeAdmin(user: UserCredential): void {

    if (user.role === 'ROLE_ADMIN') {
      return;
    }

    const confirmed = confirm(
      `Make ${user.name} an admin?`
    );

    if (!confirmed) {
      return;
    }

    this.success = '';
    this.error = '';

    this.authService.makeAdmin(user.id!).subscribe({

      next: () => {

        this.success =
          `${user.name} is now an admin`;

        this.loadUsers();
      },

      error: () => {

        this.error =
          'Failed to update role.';
      }
    });
  }

  // ─────────────────────────────────────────
  // ACTIVATE / DEACTIVATE
  // ─────────────────────────────────────────

  toggleStatus(user: UserCredential): void {

    const action =
      user.active ? 'deactivate' : 'activate';

    const confirmed = confirm(
      `Are you sure you want to ${action} ${user.name}?`
    );

    if (!confirmed) {
      return;
    }

    this.success = '';
    this.error = '';

    this.authService
      .updateUserStatus(user.id!, !user.active)
      .subscribe({

        next: (msg) => {

          this.success = msg;
          this.loadUsers();
        },

        error: () => {

          this.error =
            'Failed to update user status.';
        }
      });
  }
}