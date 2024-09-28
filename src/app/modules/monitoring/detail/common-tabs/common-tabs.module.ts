import {NgModule} from "@angular/core";
import {CenterCommonTabComponent} from "./center/center-common-tab.component";
import {SharedModule} from "../../../../_metronic/shared/shared.module";
import {AsyncPipe, NgForOf, NgIf} from "@angular/common";
import {RouterLink, RouterLinkActive} from "@angular/router";
import {TabletCommonTabComponent} from "./tablet/tablet-common-tab.component";
import {UserCommonTabComponent} from "./user/user-common-tab.component";
import {FacilitatorCommonTabComponent} from "./facilitator/facilitator-common-tab.component";
import {ProgressCommonTabComponent} from "./progress/progress-common-tab.component";
import {ProgressActivityChartComponent} from "./progress/activity-chart/progress-activity-chart.component";
import {ProgressListChartComponent} from "./progress/list-chart/progress-list-chart.component";
import {NgApexchartsModule} from "ng-apexcharts";
import {ProgressActivityGroupChartComponent} from "./progress/activity-group-chart/progress-activity-group-chart.component";
import {ReportCountGroupChartComponent} from "./progress/report-count-group-chart/report-count-group-chart.component";
import {ProgressGroupListChartComponent} from "./progress/group-list-chart/progress-group-list-chart.component";

@NgModule({
  exports: [
    CenterCommonTabComponent,
    TabletCommonTabComponent,
    UserCommonTabComponent,
    FacilitatorCommonTabComponent,
    ProgressCommonTabComponent
  ],
    imports: [
        SharedModule,
        NgIf,
        RouterLink,
        NgForOf,
        RouterLinkActive,
        NgApexchartsModule,
        AsyncPipe
    ],
  declarations: [
    CenterCommonTabComponent,
    TabletCommonTabComponent,
    UserCommonTabComponent,
    FacilitatorCommonTabComponent,
    ProgressCommonTabComponent,
    ProgressActivityChartComponent,
    ProgressListChartComponent,
    ProgressActivityGroupChartComponent,
    ReportCountGroupChartComponent,
    ProgressGroupListChartComponent
  ]
})
export class CommonTabsModule {
}
