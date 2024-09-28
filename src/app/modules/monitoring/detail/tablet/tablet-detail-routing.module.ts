import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {TabletDetailComponent} from "./tablet-detail.component";
import {TabletOverviewDetailTabComponent} from "./tab/overview/tablet-overview-detail-tab.component";
import {TabletUserDetailTabComponent} from "./tab/user/tablet-user-detail-tab.component";
import {TabletCenterDetailTabComponent} from "./tab/center/tablet-center-detail-tab.component";
import {TabletFacilitatorDetailTabComponent} from "./tab/facilitator/tablet-facilitator-detail-tab.component";


const routes: Routes = [
  {
    path: '',
    component: TabletDetailComponent,
    children: [
      {
        path: 'overview',
        component: TabletOverviewDetailTabComponent,
      },
      {
        path: 'user',
        component: TabletUserDetailTabComponent,
      },
      {
        path: 'center',
        component: TabletCenterDetailTabComponent,
      },
      {
        path: 'facilitator',
        component: TabletFacilitatorDetailTabComponent,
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
export class TabletDetailRoutingModule {}
