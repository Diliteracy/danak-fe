import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabletDetailRoutingModule } from './tablet-detail-routing.module';
import { TabletDetailComponent } from './tablet-detail.component';
import {RouterOutlet} from "@angular/router";
import {TabletOverviewDetailTabComponent} from "./tab/overview/tablet-overview-detail-tab.component";
import {TabletUserDetailTabComponent} from "./tab/user/tablet-user-detail-tab.component";
import {TabletCenterDetailTabComponent} from "./tab/center/tablet-center-detail-tab.component";
import {TabletFacilitatorDetailTabComponent} from "./tab/facilitator/tablet-facilitator-detail-tab.component";
import {MatIcon} from "@angular/material/icon";
import {MatIconButton} from "@angular/material/button";
import {SharedModule} from "../../../../_metronic/shared/shared.module";
import {WidgetsModule} from "../../../../_metronic/partials";
import {MonitoringModule} from "../../monitoring.module";
import {CommonTabsModule} from "../common-tabs/common-tabs.module";

@NgModule({
  declarations: [
    TabletDetailComponent,
    TabletOverviewDetailTabComponent,
    TabletUserDetailTabComponent,
    TabletCenterDetailTabComponent,
    TabletFacilitatorDetailTabComponent
  ],
  imports: [
    CommonModule,
    TabletDetailRoutingModule,
    RouterOutlet,
    SharedModule,
    CommonModule,
    WidgetsModule,
    MonitoringModule,
    MatIcon,
    MatIconButton,
    CommonTabsModule,
  ]
})
export class TabletDetailModule {}
