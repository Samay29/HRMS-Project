import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ReportsService } from './reports.service';

@ApiTags('reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('employee')
  @ApiOperation({ summary: 'Get employee headcount and distribution breakdown' })
  getEmployeeReport(@Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    return this.reportsService.getEmployeeReport(startDate, endDate);
  }

  @Get('leave')
  @ApiOperation({ summary: 'Get leave utilization metrics and pending approval reports' })
  getLeaveReport(@Query('startDate') startDate?: string, @Query('endDate') endDate?: string) {
    return this.reportsService.getLeaveReport(startDate, endDate);
  }
}
