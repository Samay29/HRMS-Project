import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Employee } from './employee.entity';
import { LeaveType } from './leave-type.entity';

@Entity('leave_balances')
export class LeaveBalance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'employee_id' })
  employeeId: string;

  @ManyToOne(() => Employee)
  @JoinColumn({ name: 'employee_id' })
  employee: Employee;

  @Column({ name: 'leave_type_id' })
  leaveTypeId: string;

  @ManyToOne(() => LeaveType)
  @JoinColumn({ name: 'leave_type_id' })
  leaveType: LeaveType;

  @Column({ type: 'integer', default: 0 })
  year: number;

  @Column({ name: 'total_days', type: 'decimal', precision: 5, scale: 2, default: 0 })
  totalDays: number;

  @Column({ name: 'used_days', type: 'decimal', precision: 5, scale: 2, default: 0 })
  usedDays: number;

  @Column({ name: 'pending_days', type: 'decimal', precision: 5, scale: 2, default: 0 })
  pendingDays: number;

  @Column({ name: 'available_days', type: 'decimal', precision: 5, scale: 2, default: 0 })
  availableDays: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}