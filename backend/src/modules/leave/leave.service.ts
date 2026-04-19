import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LeaveType } from '../../common/entities/leave-type.entity';
import { LeaveBalance } from '../../common/entities/leave-balance.entity';
import { LeaveApplication } from '../../common/entities/leave-application.entity';
import { User } from '../../common/entities/user.entity';
import { ApplyLeaveDto } from './dto/apply-leave.dto';
import { ApproveLeaveDto } from './dto/approve-leave.dto';

@Injectable()
export class LeaveService {
  constructor(
    @InjectRepository(LeaveType)
    private leaveTypeRepo: Repository<LeaveType>,
    @InjectRepository(LeaveBalance)
    private leaveBalanceRepo: Repository<LeaveBalance>,
    @InjectRepository(LeaveApplication)
    private leaveApplicationRepo: Repository<LeaveApplication>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async getEmployeeIdForUser(userId: string): Promise<string | null> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user || !user.employeeId) {
      return null; // admin/system users may have no linked employee
    }
    return user.employeeId;
  }

  async getAllLeaveTypes(): Promise<LeaveType[]> {
    return await this.leaveTypeRepo.find({ where: { isActive: true } });
  }

  async getEmployeeLeaveBalance(employeeId: string): Promise<LeaveBalance[]> {
    const currentYear = new Date().getFullYear();
    let balances = await this.leaveBalanceRepo.find({
      where: { employeeId, year: currentYear },
      relations: ['leaveType'],
    });

    if (balances.length === 0) {
      await this.initializeLeaveBalance(employeeId);
      balances = await this.leaveBalanceRepo.find({
        where: { employeeId, year: currentYear },
        relations: ['leaveType'],
      });
    }

    return balances;
  }

  async initializeLeaveBalance(employeeId: string): Promise<void> {
    const currentYear = new Date().getFullYear();
    const leaveTypes = await this.leaveTypeRepo.find({ where: { isActive: true } });

    for (const leaveType of leaveTypes) {
      const existing = await this.leaveBalanceRepo.findOne({
        where: { employeeId, leaveTypeId: leaveType.id, year: currentYear },
      });

      if (!existing) {
        const balance = this.leaveBalanceRepo.create({
          employeeId,
          leaveTypeId: leaveType.id,
          year: currentYear,
          totalDays: leaveType.daysAllowed,
          usedDays: 0,
          pendingDays: 0,
          availableDays: leaveType.daysAllowed,
        });
        await this.leaveBalanceRepo.save(balance);
      }
    }
  }

  async applyLeave(employeeId: string, applyLeaveDto: ApplyLeaveDto): Promise<LeaveApplication> {
    const currentYear = new Date().getFullYear();

    // Auto-initialize balance if not yet created for this employee
    let balance = await this.leaveBalanceRepo.findOne({
      where: {
        employeeId,
        leaveTypeId: applyLeaveDto.leaveTypeId,
        year: currentYear,
      },
    });

    if (!balance) {
      // Try to initialize all leave balances for this employee then re-fetch
      await this.initializeLeaveBalance(employeeId);
      balance = await this.leaveBalanceRepo.findOne({
        where: {
          employeeId,
          leaveTypeId: applyLeaveDto.leaveTypeId,
          year: currentYear,
        },
      });
    }

    if (!balance) {
      throw new NotFoundException('Leave balance not found. Ensure leave types are configured.');
    }

    const availableDays = Number(balance.availableDays);
    const requestedDays = Number(applyLeaveDto.numberOfDays);

    if (availableDays < requestedDays) {
      throw new BadRequestException(`Insufficient leave balance. Available: ${availableDays} days, Requested: ${requestedDays} days`);
    }

    const application = this.leaveApplicationRepo.create({
      employeeId,
      ...applyLeaveDto,
      status: 'Pending',
    });

    const saved = await this.leaveApplicationRepo.save(application);

    balance.pendingDays = Number(balance.pendingDays) + requestedDays;
    balance.availableDays = availableDays - requestedDays;
    await this.leaveBalanceRepo.save(balance);

    return saved;
  }

  async getMyLeaveApplications(employeeId: string): Promise<LeaveApplication[]> {
    return await this.leaveApplicationRepo.find({
      where: { employeeId },
      relations: ['leaveType'],
      order: { createdAt: 'DESC' },
    });
  }

  async getAllPendingLeaves(): Promise<LeaveApplication[]> {
    return await this.leaveApplicationRepo.find({
      where: { status: 'Pending' },
      relations: ['employee', 'leaveType'],
      order: { createdAt: 'DESC' },
    });
  }

  async getAllApprovedLeaves(): Promise<LeaveApplication[]> {
    return await this.leaveApplicationRepo.find({
      where: { status: 'Approved' },
      relations: ['employee', 'leaveType'],
      order: { startDate: 'ASC' },
    });
  }

  async approveOrRejectLeave(
    leaveId: string,
    approveLeaveDto: ApproveLeaveDto,
    approverId: string,
  ): Promise<LeaveApplication> {
    const application = await this.leaveApplicationRepo.findOne({
      where: { id: leaveId },
    });

    if (!application) {
      throw new NotFoundException('Leave application not found');
    }

    if (application.status !== 'Pending') {
      throw new BadRequestException('Leave application already processed');
    }

    const currentYear = new Date().getFullYear();
    const balance = await this.leaveBalanceRepo.findOne({
      where: {
        employeeId: application.employeeId,
        leaveTypeId: application.leaveTypeId,
        year: currentYear,
      },
    });

    if (!balance) {
      throw new NotFoundException('Leave balance not found');
    }

    application.status = approveLeaveDto.status;
    application.approvedBy = approverId;
    application.approvedAt = new Date();

    const numDays = Number(application.numberOfDays);
    if (approveLeaveDto.status === 'Approved') {
      balance.pendingDays = Number(balance.pendingDays) - numDays;
      balance.usedDays = Number(balance.usedDays) + numDays;
    } else {
      balance.pendingDays = Number(balance.pendingDays) - numDays;
      balance.availableDays = Number(balance.availableDays) + numDays;
      application.rejectionReason = approveLeaveDto.rejectionReason;
    }

    await this.leaveBalanceRepo.save(balance);
    return await this.leaveApplicationRepo.save(application);
  }

  async getLeaveStats(): Promise<any> {
    const pending = await this.leaveApplicationRepo.count({ where: { status: 'Pending' } });
    const approved = await this.leaveApplicationRepo.count({ where: { status: 'Approved' } });
    const rejected = await this.leaveApplicationRepo.count({ where: { status: 'Rejected' } });

    return { pending, approved, rejected, total: pending + approved + rejected };
  }
}