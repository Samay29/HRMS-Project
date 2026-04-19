import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EmployeeService } from '../../../core/services/employee.service';
import { OrganizationService, Department, Team, Position } from '../../../modules/organization/services/organization.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
  employeeForm: FormGroup;
  isEditMode = false;
  employeeId: string | null = null;
  loading = false;

  statusOptions = ['Active', 'Inactive', 'On Leave', 'Terminated'];
  departments: Department[] = [];
  teams: Team[] = [];
  positions: Position[] = [];
  managers: any[] = [];
  filteredTeams: Team[] = [];
  filteredPositions: Position[] = [];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar,
    private orgService: OrganizationService
  ) {
    this.employeeForm = this.fb.group({
      employeeId: ['', Validators.required],
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [''],
      joinedDate: ['', Validators.required],
      status: ['Active', Validators.required],
      address: [''],
      city: [''],
      state: [''],
      postalCode: [''],
      departmentId: [null],
      teamId: [null],
      positionId: [null],
      managerId: [null]
    });
  }

  ngOnInit(): void {
    this.orgService.getDepartments().subscribe(res => this.departments = res);
    this.orgService.getTeams().subscribe(res => { this.teams = res; this.filteredTeams = res; });
    this.orgService.getPositions().subscribe(res => { this.positions = res; this.filteredPositions = res; });
    
    // In actual enterprise app, we typically paginate this. For now fetch all:
    this.employeeService.getAll().subscribe(res => this.managers = res);

    this.employeeForm.get('departmentId')?.valueChanges.subscribe(deptId => {
      if (!deptId) {
        this.filteredTeams = this.teams;
        this.filteredPositions = this.positions;
        return;
      }
      this.filteredTeams = this.teams.filter(t => t.department?.id === deptId || t.departmentId === deptId);
      this.filteredPositions = this.positions.filter(p => !p.department || p.department.id === deptId || p.departmentId === deptId);
    });

    this.employeeId = this.route.snapshot.paramMap.get('id');
    
    if (this.employeeId) {
      this.isEditMode = true;
      this.loadEmployee();
    }
  }

  loadEmployee(): void {
    if (!this.employeeId) return;

    this.loading = true;
    this.employeeService.getById(this.employeeId).subscribe({
      next: (employee) => {
        this.employeeForm.patchValue(employee);
        this.loading = false;
      },
      error: (err) => {
        this.snackBar.open('Error loading employee', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.snackBar.open('Please fill all required fields', 'Close', { duration: 3000 });
      return;
    }

    this.loading = true;
    const employeeData = this.employeeForm.value;

    const request = this.isEditMode
      ? this.employeeService.update(this.employeeId!, employeeData)
      : this.employeeService.create(employeeData);

    request.subscribe({
      next: () => {
        const message = this.isEditMode 
          ? 'Employee updated successfully' 
          : 'Employee created successfully';
        this.snackBar.open(message, 'Close', { duration: 3000 });
        this.router.navigate(['/employees']);
      },
      error: (err) => {
        this.snackBar.open('Error saving employee', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/employees']);
  }
}