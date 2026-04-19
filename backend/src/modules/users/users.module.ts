import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from '../../common/entities/user.entity';
import { Role } from '../../common/entities/role.entity';
import { Employee } from '../../common/entities/employee.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role, Employee])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
