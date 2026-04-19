import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Department } from '../../common/entities/department.entity';
import { Team } from '../../common/entities/team.entity';
import { Position } from '../../common/entities/position.entity';
import { Employee } from '../../common/entities/employee.entity';
import { OrganizationService } from './organization.service';
import { OrganizationController } from './organization.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Department, Team, Position, Employee])
  ],
  providers: [OrganizationService],
  controllers: [OrganizationController],
  exports: [OrganizationService]
})
export class OrganizationModule {}
