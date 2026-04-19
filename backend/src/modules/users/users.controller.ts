import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('employee')
  @ApiOperation({ summary: 'Create a new user for an employee' })
  createUserForEmployee(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUserForEmployee(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users' })
  findAll() {
    return this.usersService.findAll();
  }

  @Get('roles')
  @ApiOperation({ summary: 'Get all system roles' })
  findAllRoles() {
    return this.usersService.findAllRoles();
  }

  @Patch(':id/roles')
  @ApiOperation({ summary: 'Assign roles to user' })
  assignRoles(@Param('id') id: string, @Body('roleIds') roleIds: string[]) {
    return this.usersService.assignRoles(id, roleIds);
  }

  @Post(':id/reset-password')
  @ApiOperation({ summary: 'Reset user password' })
  resetPassword(@Param('id') id: string) {
    return this.usersService.resetPassword(id);
  }
}
