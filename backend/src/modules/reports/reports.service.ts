import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from '../../common/entities/employee.entity';
import { LeaveApplication } from '../../common/entities/leave-application.entity';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Employee) private empRepo: Repository<Employee>,
    @InjectRepository(LeaveApplication) private leaveRepo: Repository<LeaveApplication>,
  ) {}

  async getEmployeeReport(startDate?: string, endDate?: string): Promise<any> {
    const query = this.empRepo.createQueryBuilder('employee')
      .leftJoinAndSelect('employee.department', 'department');
    
    if (startDate && endDate) {
        query.andWhere('employee.createdAt BETWEEN :start AND :end', { start: new Date(startDate), end: new Date(endDate) });
    } else if (startDate) {
        query.andWhere('employee.createdAt >= :start', { start: new Date(startDate) });
    } else if (endDate) {
        query.andWhere('employee.createdAt <= :end', { end: new Date(endDate) });
    }

    const employees = await query.getMany();

    const totalHeadcount = employees.length;
    const departmentDistribution = {};
    
    employees.forEach(emp => {
      const deptName = emp.department ? emp.department.name : 'Unassigned';
      if (!departmentDistribution[deptName]) departmentDistribution[deptName] = 0;
      departmentDistribution[deptName]++;
    });

    return { totalHeadcount, departmentDistribution, employees };
  }

  async getLeaveReport(startDate?: string, endDate?: string): Promise<any> {
    const query = this.leaveRepo.createQueryBuilder('leave')
      .leftJoinAndSelect('leave.leaveType', 'leaveType')
      .leftJoinAndSelect('leave.employee', 'employee');

    if (startDate && endDate) {
        query.andWhere('leave.startDate <= :end AND leave.endDate >= :start', { start: new Date(startDate), end: new Date(endDate) });
    } else if (startDate) {
        query.andWhere('leave.endDate >= :start', { start: new Date(startDate) });
    } else if (endDate) {
        query.andWhere('leave.startDate <= :end', { end: new Date(endDate) });
    }

    const leaves = await query.getMany();

    const totalLeaves = leaves.length;
    let pendingApprovals = 0;
    let approvedLeaves = 0;
    const leaveTypeDistribution = {};

    leaves.forEach(lv => {
      if (lv.status === 'Pending') pendingApprovals++;
      if (lv.status === 'Approved') approvedLeaves++;
      
      const typeName = lv.leaveType ? lv.leaveType.name : 'Unknown';
      if (!leaveTypeDistribution[typeName]) leaveTypeDistribution[typeName] = 0;
      leaveTypeDistribution[typeName]++;
    });

    return { totalLeaves, pendingApprovals, approvedLeaves, leaveTypeDistribution, leaves };
  }
}
