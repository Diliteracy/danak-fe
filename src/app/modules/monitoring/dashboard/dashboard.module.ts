import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import {DropdownMenusModule, WidgetsModule} from '../../../_metronic/partials';
import {MonitoringModule} from "../monitoring.module";
import {ProgressTimeLineComponent} from "./widgets/progress-time-line/progress-time-line.component";
import {AccessPanelComponent} from "./widgets/access-panel/access-panel.component";
import {LatestTabletsComponent} from "./widgets/latest-tablets/latest-tablets.component";
import {LatestUsersComponent} from "./widgets/latest-users/latest-users.component";
import {ReceivedReportsComponent} from "./widgets/received-reports/received-reports.component";
import {RecentLogsComponent} from "./widgets/recent-logs/recent-logs.component";
import {UnitsChildrenReportsComponent} from "./widgets/units-children-reports/units-children-reports.component";
import {NgApexchartsModule} from "ng-apexcharts";
import {InlineSVGModule} from "ng-inline-svg-2";
import {MapItemsComponent} from "./widgets/map-items/map-items.component";

@NgModule({
  declarations: [DashboardComponent,
    ProgressTimeLineComponent,
    AccessPanelComponent,
    LatestTabletsComponent,
    LatestUsersComponent,
    ReceivedReportsComponent,
    RecentLogsComponent,
    UnitsChildrenReportsComponent,
    MapItemsComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: '',
        component: DashboardComponent,
      },
    ]),
    WidgetsModule,
    MonitoringModule,
    NgApexchartsModule,
    InlineSVGModule,
    DropdownMenusModule
  ],
})
export class DashboardModule {}
