import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Department } from '../../common/entities/department.entity';
import { Team } from '../../common/entities/team.entity';
import { Position } from '../../common/entities/position.entity';
import { Employee } from '../../common/entities/employee.entity';

@Injectable()
export class OrganizationService {
  constructor(
    @InjectRepository(Department) private deptRepo: Repository<Department>,
    @InjectRepository(Team) private teamRepo: Repository<Team>,
    @InjectRepository(Position) private positionRepo: Repository<Position>,
    @InjectRepository(Employee) private employeeRepo: Repository<Employee>,
  ) {}

  async getDepartments(): Promise<Department[]> {
    return this.deptRepo.find({ relations: ['head'] });
  }

  async createDepartment(data: Partial<Department>): Promise<Department> {
    const dept = this.deptRepo.create(data);
    return this.deptRepo.save(dept);
  }

  async updateDepartment(id: string, data: any): Promise<Department> {
    await this.deptRepo.update(id, data);
    return this.deptRepo.findOne({ where: { id } });
  }

  async deleteDepartment(id: string): Promise<void> {
    await this.deptRepo.delete(id);
  }

  async getTeams(): Promise<Team[]> {
    return this.teamRepo.find({ relations: ['department', 'lead'] });
  }

  async createTeam(data: Partial<Team>): Promise<Team> {
    const team = this.teamRepo.create(data);
    return this.teamRepo.save(team);
  }

  async updateTeam(id: string, data: any): Promise<Team> {
    await this.teamRepo.update(id, data);
    return this.teamRepo.findOne({ where: { id } });
  }

  async deleteTeam(id: string): Promise<void> {
    await this.teamRepo.delete(id);
  }

  async getPositions(): Promise<Position[]> {
    return this.positionRepo.find({ relations: ['department'] });
  }

  async createPosition(data: Partial<Position>): Promise<Position> {
    const pos = this.positionRepo.create(data);
    return this.positionRepo.save(pos);
  }

  async updatePosition(id: string, data: any): Promise<Position> {
    await this.positionRepo.update(id, data);
    return this.positionRepo.findOne({ where: { id } });
  }

  async deletePosition(id: string): Promise<void> {
    await this.positionRepo.delete(id);
  }

  async getOrganizationChart(): Promise<any> {
    const employees = await this.employeeRepo.find({
      relations: ['position', 'department', 'team', 'manager'],
      select: ['id', 'firstName', 'lastName', 'email', 'position', 'manager']
    });

    const empMap = new Map();
    employees.forEach(emp => {
      empMap.set(emp.id, {
        id: emp.id,
        name: `${emp.firstName} ${emp.lastName}`,
        title: emp.position?.title || 'Employee',
        managerId: emp.manager?.id || null,
        children: []
      });
    });

    const orgChart = [];
    empMap.forEach(node => {
      if (node.managerId) {
        const manager = empMap.get(node.managerId);
        if (manager) {
          manager.children.push(node);
        } else {
          orgChart.push(node);
        }
      } else {
        orgChart.push(node);
      }
    });

    return orgChart;
  }
}
