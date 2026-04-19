import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { ActivityLogsComponent } from './activity-logs/activity-logs.component';

const routes: Routes = [
  { path: '', component: UserListComponent },
  { path: 'logs', component: ActivityLogsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule { }
