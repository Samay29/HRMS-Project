import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditController } from './audit.controller';
import { AuditService } from './audit.service';
import { ActivityLog } from '../../common/entities/activity-log.entity';
import { Role } from '../../common/entities/role.entity';
import { PermissionsGuard } from '../auth/guards/permissions.guard';

@Module({
  imports: [TypeOrmModule.forFeature([ActivityLog, Role])],
  controllers: [AuditController],
  providers: [AuditService, PermissionsGuard],
  exports: [AuditService]
})
export class AuditModule {}
