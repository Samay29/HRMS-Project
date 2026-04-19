import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from '../../common/entities/employee.entity';
import { LeaveApplication } from '../../common/entities/leave-application.entity';
import { LeaveBalance } from '../../common/entities/leave-balance.entity';
import { ActivityLog } from '../../common/entities/activity-log.entity';
import { User } from '../../common/entities/user.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Employee) private employeeRepo: Repository<Employee>,
    @InjectRepository(LeaveApplication) private leaveAppRepo: Repository<LeaveApplication>,
    @InjectRepository(LeaveBalance) private leaveBalanceRepo: Repository<LeaveBalance>,
    @InjectRepository(ActivityLog) private activityRepo: Repository<ActivityLog>,
    @InjectRepository(User) private userRepo: Repository<User>,
  ) {}

  async getStats(userId: string) {
    const currentYear = new Date().getFullYear();

    // Employee counts
    const allEmployees = await this.employeeRepo.find();
    const totalEmployees = allEmployees.length;
    const activeEmployees = allEmployees.filter(e => e.status === 'Active').length;
    const onLeaveEmployees = allEmployees.filter(e => e.status === 'On Leave').length;

    // Pending approvals
    const pendingApprovals = await this.leaveAppRepo.count({ where: { status: 'Pending' } });

    // Leave stats
    const pendingLeaves = await this.leaveAppRepo.count({ where: { status: 'Pending' } });
    const approvedLeaves = await this.leaveAppRepo.count({ where: { status: 'Approved' } });
    const rejectedLeaves = await this.leaveAppRepo.count({ where: { status: 'Rejected' } });

    // My leave balance (total available across all leave types)
    const user = await this.userRepo.findOne({ where: { id: userId } });
    let myLeaveBalance = 0;
    if (user?.employeeId) {
      const balances = await this.leaveBalanceRepo.find({
        where: { employeeId: user.employeeId, year: currentYear },
      });
      myLeaveBalance = balances.reduce((sum, b) => sum + Number(b.availableDays), 0);
    }

    // Department breakdown
    const deptMap: Record<string, number> = {};
    for (const emp of allEmployees) {
      const deptId = (emp as any).departmentId || 'Unassigned';
      deptMap[deptId] = (deptMap[deptId] || 0) + 1;
    }
    const employeesByDepartment = Object.entries(deptMap).map(([name, count]) => ({ name, count }));

    // Monthly leave trend (last 6 months)
    const monthlyLeavesTrend = await this.getMonthlyLeaveTrend();

    // Recent activities (last 8 audit log entries)
    const recentActivities = await this.activityRepo.find({
      order: { createdAt: 'DESC' },
      take: 8,
    });

    return {
      totalEmployees,
      activeEmployees,
      onLeaveEmployees,
      pendingApprovals,
      myLeaveBalance,
      leaveStats: { pending: pendingLeaves, approved: approvedLeaves, rejected: rejectedLeaves },
      employeesByDepartment,
      monthlyLeavesTrend,
      recentActivities,
    };
  }

  private async getMonthlyLeaveTrend() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const trend = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const start = new Date(d.getFullYear(), d.getMonth(), 1);
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      const count = await this.leaveAppRepo
        .createQueryBuilder('la')
        .where('la.startDate >= :start AND la.startDate <= :end', { start, end })
        .getCount();
      trend.push({ month: months[d.getMonth()], count });
    }
    return trend;
  }
}
