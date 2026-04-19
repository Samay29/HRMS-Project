import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLog } from '../../common/entities/activity-log.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(ActivityLog)
    private logsRepository: Repository<ActivityLog>,
  ) {}

  async createLog(userId: string, action: string, resource: string, resourceId: string, details: any) {
    const log = this.logsRepository.create({
      userId,
      action,
      resource,
      resourceId,
      details: JSON.stringify(details),
    });
    return await this.logsRepository.save(log);
  }

  async findAll() {
    return await this.logsRepository.find({
      order: { createdAt: 'DESC' },
      take: 100, // Recent 100 logs
    });
  }
}
