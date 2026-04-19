import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyLeavesComponent } from './my-leaves/my-leaves.component';
import { ApplyLeaveComponent } from './apply-leave/apply-leave.component';
import { LeaveApprovalsComponent } from './leave-approvals/leave-approvals.component';
import { LeaveCalendarComponent } from './leave-calendar/leave-calendar.component';

const routes: Routes = [
  { path: '', redirectTo: 'my-leaves', pathMatch: 'full' },
  { path: 'my-leaves', component: MyLeavesComponent },
  { path: 'apply', component: ApplyLeaveComponent },
  { path: 'approvals', component: LeaveApprovalsComponent },
  { path: 'calendar', component: LeaveCalendarComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LeaveRoutingModule { }