import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OrganizationService } from './organization.service';

@ApiTags('organization')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('organization')
export class OrganizationController {
  constructor(private readonly orgService: OrganizationService) {}

  @Get('chart')
  @ApiOperation({ summary: 'Get organization reporting hierarchy chart' })
  getOrgChart() {
    return this.orgService.getOrganizationChart();
  }

  @Get('departments')
  @ApiOperation({ summary: 'Get all departments' })
  getDepartments() { return this.orgService.getDepartments(); }
  
  @Post('departments')
  @ApiOperation({ summary: 'Create department' })
  createDepartment(@Body() data: any) { return this.orgService.createDepartment(data); }

  @Put('departments/:id')
  @ApiOperation({ summary: 'Update department' })
  updateDepartment(@Param('id') id: string, @Body() data: any) { return this.orgService.updateDepartment(id, data); }

  @Delete('departments/:id')
  @ApiOperation({ summary: 'Delete department' })
  deleteDepartment(@Param('id') id: string) { return this.orgService.deleteDepartment(id); }

  @Get('teams')
  @ApiOperation({ summary: 'Get all teams' })
  getTeams() { return this.orgService.getTeams(); }
  
  @Post('teams')
  @ApiOperation({ summary: 'Create team' })
  createTeam(@Body() data: any) { return this.orgService.createTeam(data); }

  @Put('teams/:id')
  @ApiOperation({ summary: 'Update team' })
  updateTeam(@Param('id') id: string, @Body() data: any) { return this.orgService.updateTeam(id, data); }

  @Delete('teams/:id')
  @ApiOperation({ summary: 'Delete team' })
  deleteTeam(@Param('id') id: string) { return this.orgService.deleteTeam(id); }

  @Get('positions')
  @ApiOperation({ summary: 'Get all positions' })
  getPositions() { return this.orgService.getPositions(); }
  
  @Post('positions')
  @ApiOperation({ summary: 'Create position' })
  createPosition(@Body() data: any) { return this.orgService.createPosition(data); }

  @Put('positions/:id')
  @ApiOperation({ summary: 'Update position' })
  updatePosition(@Param('id') id: string, @Body() data: any) { return this.orgService.updatePosition(id, data); }

  @Delete('positions/:id')
  @ApiOperation({ summary: 'Delete position' })
  deletePosition(@Param('id') id: string) { return this.orgService.deletePosition(id); }
}
