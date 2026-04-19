import { Component, OnInit } from '@angular/core';
import { OrganizationService, Department, Team, Position } from '../services/organization.service';

@Component({
  selector: 'app-org-dashboard',
  templateUrl: './org-dashboard.component.html',
  styleUrls: ['./org-dashboard.component.css']
})
export class OrgDashboardComponent implements OnInit {
  departments: Department[] = [];
  teams: Team[] = [];
  positions: Position[] = [];
  orgChart: any[] = [];
  
  newDept: Partial<Department> = { name: '', code: '', description: '' };
  newTeam: Partial<Team> = { name: '', departmentId: '' };
  newPos: Partial<Position> = { title: '', level: 1, departmentId: '' };

  deptColumns = ['name', 'code', 'actions'];
  teamColumns = ['name', 'department', 'actions'];
  posColumns = ['title', 'level', 'department', 'actions'];

  constructor(private orgService: OrganizationService) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.orgService.getDepartments().subscribe(res => this.departments = res);
    this.orgService.getTeams().subscribe(res => this.teams = res);
    this.orgService.getPositions().subscribe(res => this.positions = res);
    this.orgService.getOrgChart().subscribe(res => this.orgChart = res);
  }

  addDepartment() {
    if (!this.newDept.name || !this.newDept.code) return;
    this.orgService.createDepartment(this.newDept).subscribe(() => {
      this.newDept = { name: '', code: '', description: '' };
      this.loadAll();
    });
  }

  deleteDepartment(id: string) {
    if (!id) return;
    this.orgService.deleteDepartment(id).subscribe(() => this.loadAll());
  }

  addTeam() {
    if (!this.newTeam.name || !this.newTeam.departmentId) return;
    this.orgService.createTeam(this.newTeam).subscribe(() => {
      this.newTeam = { name: '', departmentId: '' };
      this.loadAll();
    });
  }

  deleteTeam(id: string) {
    if (!id) return;
    this.orgService.deleteTeam(id).subscribe(() => this.loadAll());
  }

  addPosition() {
    if (!this.newPos.title || !this.newPos.departmentId) return;
    this.orgService.createPosition(this.newPos).subscribe(() => {
      this.newPos = { title: '', level: 1, departmentId: '' };
      this.loadAll();
    });
  }

  deletePosition(id: string) {
    if (!id) return;
    this.orgService.deletePosition(id).subscribe(() => this.loadAll());
  }
}
