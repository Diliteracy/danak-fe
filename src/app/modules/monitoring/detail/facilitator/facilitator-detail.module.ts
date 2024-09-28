import { NgModule } from '@angular/core';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import { FacilitatorDetailRoutingModule } from './facilitator-detail-routing.module';
import { FacilitatorDetailComponent } from './facilitator-detail.component';
import {RouterOutlet} from "@angular/router";
import {FacilitatorOverviewDetailTabComponent} from "./tab/overview/facilitator-overview-detail-tab.component";
import {FacilitatorTabletDetailTabComponent} from "./tab/tablet/facilitator-tablet-detail-tab.component";
import {FacilitatorUserDetailTabComponent} from "./tab/user/facilitator-user-detail-tab.component";
import {FacilitatorCenterDetailTabComponent} from "./tab/center/facilitator-center-detail-tab.component";
import {SharedModule} from "../../../../_metronic/shared/shared.module";
import {WidgetsModule} from "../../../../_metronic/partials";
import {CommonTabsModule} from "../common-tabs/common-tabs.module";
import {MonitoringModule} from "../../monitoring.module";

@NgModule({
  declarations: [
    FacilitatorDetailComponent,
    FacilitatorOverviewDetailTabComponent,
    FacilitatorTabletDetailTabComponent,
    FacilitatorUserDetailTabComponent,
    FacilitatorCenterDetailTabComponent
  ],
    imports: [
        CommonModule,
        FacilitatorDetailRoutingModule,
        RouterOutlet,
        SharedModule,
        CommonModule,
        WidgetsModule,
        NgOptimizedImage,
        CommonTabsModule,
        MonitoringModule,
    ]
})
export class FacilitatorDetailModule {}
