import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ChartData, ChartOptions, ChartType } from 'chart.js';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService, DashboardStats } from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  user: any;
  loading = true;
  currentYear = new Date().getFullYear();
  stats: DashboardStats = {
    totalEmployees: 0,
    activeEmployees: 0,
    onLeaveEmployees: 0,
    pendingApprovals: 0,
    myLeaveBalance: 0,
    leaveStats: { pending: 0, approved: 0, rejected: 0 },
    employeesByDepartment: [],
    monthlyLeavesTrend: [],
    recentActivities: []
  };

  // ─── Bar Chart: Monthly Leave Trend ───────────────────────────────────────
  barChartType: ChartType = 'bar';
  barChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index' }
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } }
    }
  };
  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [{
      data: [],
      label: 'Leave Applications',
      backgroundColor: 'rgba(63,81,181,0.6)',
      borderColor: '#3f51b5',
      borderWidth: 1,
      borderRadius: 6
    }]
  };

  // ─── Doughnut Chart: Leave Status ─────────────────────────────────────────
  doughnutChartType: ChartType = 'doughnut';
  doughnutChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }
    }
  };
  doughnutChartData: ChartData<'doughnut'> = {
    labels: ['Pending', 'Approved', 'Rejected'],
    datasets: [{ data: [0, 0, 0], backgroundColor: ['#ff9800', '#4caf50', '#f44336'] }]
  };

  constructor(
    public authService: AuthService,
    private router: Router,
    private dashboardService: DashboardService,
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => this.user = user);
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    this.dashboardService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.buildCharts(data);
        this.loading = false;
      },
      error: (err) => {
        console.error('Dashboard load error:', err);
        this.loading = false;
      }
    });
  }

  buildCharts(data: DashboardStats): void {
    // Bar: monthly trend
    this.barChartData = {
      labels: data.monthlyLeavesTrend.map(m => m.month),
      datasets: [{
        data: data.monthlyLeavesTrend.map(m => m.count),
        label: 'Leave Applications',
        backgroundColor: 'rgba(63,81,181,0.65)',
        borderColor: '#3f51b5',
        borderWidth: 1,
        borderRadius: 6
      }]
    };

    // Doughnut: leave status
    this.doughnutChartData = {
      labels: ['Pending', 'Approved', 'Rejected'],
      datasets: [{
        data: [data.leaveStats.pending, data.leaveStats.approved, data.leaveStats.rejected],
        backgroundColor: ['#ff9800', '#4caf50', '#f44336']
      }]
    };
  }

  getActivityIcon(action: string): string {
    const map: Record<string, string> = {
      'POST': 'add_circle',
      'PATCH': 'edit',
      'DELETE': 'delete',
      'PUT': 'sync'
    };
    return map[action] || 'history';
  }

  getActivityColor(action: string): string {
    const map: Record<string, string> = {
      'POST': '#4caf50', 'PATCH': '#2196f3', 'DELETE': '#f44336', 'PUT': '#ff9800'
    };
    return map[action] || '#9e9e9e';
  }

  formatTime(dateStr: string): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now.getTime() - d.getTime()) / 60000);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  }

  // Quick actions
  navigate(path: string): void { this.router.navigate([path]); }
}