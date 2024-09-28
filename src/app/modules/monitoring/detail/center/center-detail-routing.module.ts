import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {CenterDetailComponent} from "./center-detail.component";
import {CenterFacilitatorDetailTabComponent} from "./tab/facilitator/center-facilitator-detail-tab.component";
import {CenterTabletDetailTabComponent} from "./tab/tablet/center-tablet-detail-tab.component";
import {CenterUserDetailTabComponent} from "./tab/user/center-user-detail-tab.component";
import {CenterOverviewDetailTabComponent} from "./tab/overview/center-overview-detail-tab.component";


const routes: Routes = [
  {
    path: '',
    component: CenterDetailComponent,
    children: [
      {
        path: 'overview',
        component: CenterOverviewDetailTabComponent,
      },
      {
        path: 'tablet',
        component: CenterTabletDetailTabComponent,
      },
      {
        path: 'user',
        component: CenterUserDetailTabComponent,
      },
      {
        path: 'facilitator',
        component: CenterFacilitatorDetailTabComponent,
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
export class CenterDetailRoutingModule {}
