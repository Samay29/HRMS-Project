import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  user: any;

  menuItems = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'people', label: 'Employees', route: '/employees' },
    { icon: 'event_busy', label: 'Leave Management', route: '/leave' },
    { icon: 'business', label: 'Organization', route: '/organization' },
    { icon: 'assessment', label: 'Reports', route: '/reports' },
    { icon: 'manage_accounts', label: 'User Management', route: '/users' },
    { icon: 'history', label: 'Activity Logs', route: '/users/logs' },
    { icon: 'settings', label: 'Settings', route: '/settings' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.authService.currentUser.subscribe(user => {
      this.user = user;
    });
  }

  logout(): void {
    this.authService.logout();
  }

  isActive(route: string): boolean {
    return this.router.url.startsWith(route);
  }
}