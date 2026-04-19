import { Controller, Get, Post, Body, Param, Patch, UseGuards, Request, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { LeaveService } from './leave.service';
import { ApplyLeaveDto } from './dto/apply-leave.dto';
import { ApproveLeaveDto } from './dto/approve-leave.dto';

@ApiTags('leave')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('leave')
export class LeaveController {
  constructor(private readonly leaveService: LeaveService) {}

  @Get('types')
  @ApiOperation({ summary: 'Get all leave types' })
  async getLeaveTypes() {
    return await this.leaveService.getAllLeaveTypes();
  }

  @Get('balance')
  @ApiOperation({ summary: 'Get my leave balance' })
  async getMyLeaveBalance(@Request() req) {
    const employeeId = await this.leaveService.getEmployeeIdForUser(req.user.userId);
    if (!employeeId) return [];
    return await this.leaveService.getEmployeeLeaveBalance(employeeId);
  }

  @Post('apply')
  @ApiOperation({ summary: 'Apply for leave' })
  async applyLeave(@Request() req, @Body() applyLeaveDto: ApplyLeaveDto) {
    const employeeId = await this.leaveService.getEmployeeIdForUser(req.user.userId);
    if (!employeeId) throw new BadRequestException('Admin accounts cannot apply for leave');
    return await this.leaveService.applyLeave(employeeId, applyLeaveDto);
  }

  @Get('my-leaves')
  @ApiOperation({ summary: 'Get my leave applications' })
  async getMyLeaves(@Request() req) {
    const employeeId = await this.leaveService.getEmployeeIdForUser(req.user.userId);
    if (!employeeId) return [];
    return await this.leaveService.getMyLeaveApplications(employeeId);
  }

  @Get('pending')
  @ApiOperation({ summary: 'Get all pending leave applications' })
  async getPendingLeaves() {
    return await this.leaveService.getAllPendingLeaves();
  }

  @Get('calendar')
  @ApiOperation({ summary: 'Get all approved leaves for the organization calendar' })
  async getCalendarLeaves() {
    return await this.leaveService.getAllApprovedLeaves();
  }

  @Patch(':id/approve')
  @ApiOperation({ summary: 'Approve or reject leave' })
  async approveLeave(
    @Param('id') id: string,
    @Body() approveLeaveDto: ApproveLeaveDto,
    @Request() req,
  ) {
    return await this.leaveService.approveOrRejectLeave(id, approveLeaveDto, req.user.userId);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get leave statistics' })
  async getLeaveStats() {
    return await this.leaveService.getLeaveStats();
  }
}