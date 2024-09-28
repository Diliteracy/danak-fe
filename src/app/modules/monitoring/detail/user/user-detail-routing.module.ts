import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {UserDetailComponent} from "./user-detail.component";
import {UserProgressDetailsTabComponent} from "./tab/progress/user-progress-details-tab.component";
import {UserTabletDetailTabComponent} from "./tab/tablet/user-tablet-detail-tab.component";
import {UserCenterDetailTabComponent} from "./tab/center/user-center-detail-tab.component";
import {UserFacilitatorDetailTabComponent} from "./tab/facilitator/user-facilitator-detail-tab.component";


const routes: Routes = [
  {
    path: '',
    component: UserDetailComponent,
    children: [
      {
        path: 'overview',
        component: UserProgressDetailsTabComponent,
      },
      {
        path: 'tablet',
        component: UserTabletDetailTabComponent,
      },
      {
        path: 'center',
        component: UserCenterDetailTabComponent,
      },
      {
        path: 'facilitator',
        component: UserFacilitatorDetailTabComponent,
      },
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: '**', redirectTo: 'overview', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserDetailRoutingModule {}
