import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../common/entities/user.entity';
import { Role } from '../../common/entities/role.entity';
import { Employee } from '../../common/entities/employee.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as crypto from 'crypto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
    @InjectRepository(Employee)
    private employeesRepository: Repository<Employee>,
  ) {}

  async createUserForEmployee(createUserDto: CreateUserDto) {
    const { employeeId, username, roleIds } = createUserDto;

    const existingByEmployee = await this.usersRepository.findOne({ where: { employeeId } });
    if (existingByEmployee) {
      throw new BadRequestException(`This employee already has a user account (username: ${existingByEmployee.username}). Use the Assign Roles or Reset Password actions instead.`);
    }

    const existingByUsername = await this.usersRepository.findOne({ where: { username } });
    if (existingByUsername) {
      throw new BadRequestException(`Username "${username}" is already taken. Please choose a different username.`);
    }

    const employee = await this.employeesRepository.findOne({ where: { id: employeeId } });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const roles = [];
    if (roleIds && roleIds.length > 0) {
      for (const roleId of roleIds) {
        const role = await this.rolesRepository.findOne({ where: { id: roleId } });
        if (role) roles.push(role);
      }
    }

    const tempPassword = crypto.randomBytes(4).toString('hex'); // 8 char temp password
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const user = this.usersRepository.create({
      employeeId,
      username,
      password: hashedPassword,
      roles,
      isActive: true,
      createdBy: null, // no audit user ID available at creation time
    });

    await this.usersRepository.save(user);

    return {
      message: 'User created successfully',
      user: { id: user.id, username: user.username, employeeId: user.employeeId },
      tempPassword,
    };
  }

  async findAll() {
    return this.usersRepository.find({ relations: ['roles'] });
  }

  async findAllRoles() {
    return this.rolesRepository.find();
  }

  async assignRoles(userId: string, roleIds: string[]) {
    const user = await this.usersRepository.findOne({ where: { id: userId }, relations: ['roles'] });
    if (!user) throw new NotFoundException('User not found');

    const roles = [];
    for (const roleId of roleIds) {
      const role = await this.rolesRepository.findOne({ where: { id: roleId } });
      if (role) roles.push(role);
    }

    user.roles = roles;
    await this.usersRepository.save(user);
    return user;
  }

  async resetPassword(userId: string) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const tempPassword = crypto.randomBytes(4).toString('hex');
    user.password = await bcrypt.hash(tempPassword, 10);
    await this.usersRepository.save(user);

    return { message: 'Password reset successfully', tempPassword };
  }
}
