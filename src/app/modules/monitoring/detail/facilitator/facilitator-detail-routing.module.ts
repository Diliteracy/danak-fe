import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {FacilitatorDetailComponent} from "./facilitator-detail.component";
import {FacilitatorOverviewDetailTabComponent} from "./tab/overview/facilitator-overview-detail-tab.component";
import {FacilitatorTabletDetailTabComponent} from "./tab/tablet/facilitator-tablet-detail-tab.component";
import {FacilitatorCenterDetailTabComponent} from "./tab/center/facilitator-center-detail-tab.component";
import {FacilitatorUserDetailTabComponent} from "./tab/user/facilitator-user-detail-tab.component";


const routes: Routes = [
  {
    path: '',
    component: FacilitatorDetailComponent,
    children: [
      {
        path: 'overview',
        component: FacilitatorOverviewDetailTabComponent,
      },
      {
        path: 'tablet',
        component: FacilitatorTabletDetailTabComponent,
      },
      {
        path: 'center',
        component: FacilitatorCenterDetailTabComponent,
      },
      {
        path: 'user',
        component: FacilitatorUserDetailTabComponent,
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
export class FacilitatorDetailRoutingModule {}
