import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { EmployeesModule } from './modules/employees/employees.module';
import { LeaveModule } from './modules/leave/leave.module';
import { OrganizationModule } from './modules/organization/organization.module';
import { ReportsModule } from './modules/reports/reports.module';
import { MastersModule } from './modules/masters/masters.module';
import { AuditModule } from './modules/audit/audit.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { User } from './common/entities/user.entity';
import { Role } from './common/entities/role.entity';
import { Employee } from './common/entities/employee.entity';
import { LeaveType } from './common/entities/leave-type.entity';
import { LeaveBalance } from './common/entities/leave-balance.entity';
import { LeaveApplication } from './common/entities/leave-application.entity';
import { Department } from './common/entities/department.entity';
import { Team } from './common/entities/team.entity';
import { Position } from './common/entities/position.entity';
import { Permission } from './common/entities/permission.entity';
import { ActivityLog } from './common/entities/activity-log.entity';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        entities: [User, Role, Employee, LeaveType, LeaveBalance, LeaveApplication, Department, Team, Position, Permission, ActivityLog],
        synchronize: configService.get('DB_SYNCHRONIZE') === 'true',
        logging: true,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UsersModule,
    EmployeesModule,
    LeaveModule,
    OrganizationModule,
    ReportsModule,
    MastersModule,
    AuditModule,
    DashboardModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}