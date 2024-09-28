import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CenterDetailRoutingModule} from './center-detail-routing.module';
import {CenterDetailComponent} from './center-detail.component';
import {RouterOutlet} from "@angular/router";
import {CenterUserDetailTabComponent} from "./tab/user/center-user-detail-tab.component";
import {CenterFacilitatorDetailTabComponent} from "./tab/facilitator/center-facilitator-detail-tab.component";
import {CenterOverviewDetailTabComponent} from "./tab/overview/center-overview-detail-tab.component";
import {CenterTabletDetailTabComponent} from "./tab/tablet/center-tablet-detail-tab.component";
import {SharedModule} from "../../../../_metronic/shared/shared.module";
import {WidgetsModule} from "../../../../_metronic/partials";
import {MonitoringModule} from "../../monitoring.module";
import {CommonTabsModule} from "../common-tabs/common-tabs.module";

@NgModule({
  declarations: [
    CenterDetailComponent,
    CenterUserDetailTabComponent,
    CenterFacilitatorDetailTabComponent,
    CenterOverviewDetailTabComponent,
    CenterTabletDetailTabComponent
  ],
    imports: [
        CommonModule,
        CenterDetailRoutingModule,
        RouterOutlet,
        SharedModule,
        CommonModule,
        WidgetsModule,
        MonitoringModule,
        CommonTabsModule,
    ]
})
export class CenterDetailModule {}
