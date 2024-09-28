import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserDetailRoutingModule } from './user-detail-routing.module';
import { UserDetailComponent } from './user-detail.component';
import {UserProgressDetailsTabComponent} from "./tab/progress/user-progress-details-tab.component";
import {RouterOutlet} from "@angular/router";
import {UserFacilitatorDetailTabComponent} from "./tab/facilitator/user-facilitator-detail-tab.component";
import {UserCenterDetailTabComponent} from "./tab/center/user-center-detail-tab.component";
import {UserTabletDetailTabComponent} from "./tab/tablet/user-tablet-detail-tab.component";
import {NgApexchartsModule} from "ng-apexcharts";
import {SharedModule} from "../../../../_metronic/shared/shared.module";
import {WidgetsModule} from "../../../../_metronic/partials";
import {MonitoringModule} from "../../monitoring.module";
import {CommonTabsModule} from "../common-tabs/common-tabs.module";

@NgModule({
  declarations: [
    UserDetailComponent,
    UserProgressDetailsTabComponent,
    UserFacilitatorDetailTabComponent,
    UserCenterDetailTabComponent,
    UserTabletDetailTabComponent
  ],
  imports: [
    CommonModule,
    UserDetailRoutingModule,
    RouterOutlet,
    SharedModule,
    CommonModule,
    WidgetsModule,
    MonitoringModule,
    NgApexchartsModule,
    CommonTabsModule
  ]
})
export class UserDetailModule {}
