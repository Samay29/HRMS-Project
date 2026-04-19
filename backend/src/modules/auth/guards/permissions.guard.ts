import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../../../common/decorators/permissions.decorator';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '../../../common/entities/role.entity';
import { Repository, In } from 'typeorm';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    
    if (!user || !user.roles || user.roles.length === 0) {
      throw new ForbiddenException('No roles assigned');
    }

    const roles = await this.rolesRepository.find({
      where: { code: In(user.roles) },
      relations: ['permissions'],
    });

    const userPermissions = roles.flatMap(role => role.permissions?.map(p => p.code) || []);
    
    const hasPermission = requiredPermissions.some(permission => userPermissions.includes(permission));
    
    if (!hasPermission) {
      throw new ForbiddenException('Insufficient permissions');
    }
    
    return true;
  }
}
