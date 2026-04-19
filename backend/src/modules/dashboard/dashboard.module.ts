import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { Employee } from '../../common/entities/employee.entity';
import { LeaveApplication } from '../../common/entities/leave-application.entity';
import { LeaveBalance } from '../../common/entities/leave-balance.entity';
import { ActivityLog } from '../../common/entities/activity-log.entity';
import { User } from '../../common/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Employee, LeaveApplication, LeaveBalance, ActivityLog, User]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
