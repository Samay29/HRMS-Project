import { Component, OnInit } from '@angular/core';
import { LeaveService, LeaveApplication } from '../services/leave.service';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  leaves: LeaveApplication[];
}

@Component({
  selector: 'app-leave-calendar',
  templateUrl: './leave-calendar.component.html',
  styleUrls: ['./leave-calendar.component.css']
})
export class LeaveCalendarComponent implements OnInit {
  currentDate = new Date();
  daysInMonth: CalendarDay[] = [];
  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  approvedLeaves: LeaveApplication[] = [];

  constructor(private leaveService: LeaveService) {}

  ngOnInit() {
    this.loadCalendarLeaves();
  }

  loadCalendarLeaves() {
    this.leaveService.getCalendarLeaves().subscribe({
      next: (res: LeaveApplication[]) => {
        this.approvedLeaves = res;
        this.generateCalendar();
      },
      error: (err: any) => console.error('Error loading calendar leaves', err)
    });
  }

  generateCalendar() {
    this.daysInMonth = [];
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startingDayOfWeek = firstDayOfMonth.getDay();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const d = new Date(year, month, -i);
      this.daysInMonth.push(this.createCalendarDay(d, false));
    }

    for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
        const d = new Date(year, month, i);
        this.daysInMonth.push(this.createCalendarDay(d, true));
    }

    const remainingCells = 42 - this.daysInMonth.length;
    for (let i = 1; i <= remainingCells; i++) {
      const d = new Date(year, month + 1, i);
      this.daysInMonth.push(this.createCalendarDay(d, false));
    }
  }

  createCalendarDay(date: Date, isCurrentMonth: boolean): CalendarDay {
    date.setHours(0,0,0,0);
    
    const leavesOnThisDay = this.approvedLeaves.filter(leave => {
      const start = new Date(leave.startDate);
      const end = new Date(leave.endDate);
      start.setHours(0,0,0,0);
      end.setHours(23,59,59,999);
      return date >= start && date <= end;
    });

    return { date, isCurrentMonth, leaves: leavesOnThisDay };
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  }

  prevMonth() {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
    this.generateCalendar();
  }

  nextMonth() {
    this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
    this.generateCalendar();
  }
}
