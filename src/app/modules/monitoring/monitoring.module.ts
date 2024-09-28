import {
  ActivityFilterDropdownMenuComponent
} from "./list/progress/filter-dropdown-menu/activity-filter-dropdown-menu.component";
import {CardsModule, DropdownMenusModule, ExtrasModule, WidgetsModule} from '../../_metronic/partials';
import {CenterCardComponent} from "./list/center/cards/card/center.card.component";
import {
  CenterFacilitatorRelationComponent
} from "./list/center-facilitator-relation/center-facilitator-relation.component";
import {
  CenterFacilitatorRelationTable
} from "./list/center-facilitator-relation/table/center-facilitator-relation-table";
import {ClipboardModule} from "ngx-clipboard";
import {CommonModule, NgOptimizedImage} from '@angular/common';
import {CreateEditCenterComponent} from "./create/center/create-edit-center.component";
import {
  CreateCenterFacilitatorRelationComponent
} from "./create/center-facilitator-relation/create-center-facilitator-relation.component";
import {
  CreateCenterFacilitatorRelationFormComponent
} from "./create/center-facilitator-relation/form/create-center-facilitator-relation-form.component";
import {CreateCenterFormComponent} from "./create/center/form/create-center-form.component";
import {CreateEditFacilitatorComponent} from "./create/facilitator/create-edit-facilitator.component";
import {CreateEditFacilitatorFormComponent} from "./create/facilitator/form/create-edit-facilitator-form.component";
import {FacilitatorCardComponent} from "./list/facilitator/cards/card/facilitator.card.component";
import {FacilitatorCardsComponent} from "./list/facilitator/cards/facilitator.cards.component";
import {FacilitatorComponent} from "./list/facilitator/facilitator.component";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HoverableBadge} from "./list/progress/hoverable-badge/hoverable-badge";
import {InlineSVGModule} from 'ng-inline-svg-2';
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatFormField, MatOption, MatSelect} from "@angular/material/select";
import {MatIcon, MatIconModule} from "@angular/material/icon";
import {MatPaginator} from "@angular/material/paginator";
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import {MatRadioButton, MatRadioGroup} from "@angular/material/radio";
import {NgApexchartsModule} from "ng-apexcharts";
import {NgModule} from '@angular/core';
import {NgbDropdownModule, NgbTooltip} from "@ng-bootstrap/ng-bootstrap";
import {ProgressComponent} from "./list/progress/progress.component";
import {RouterLink, RouterLinkActive, RouterOutlet} from "@angular/router";
import {SharedModule} from "../../_metronic/shared/shared.module";
import {TableProgressComponent} from "./list/progress/table/table-progress.component";
import {TableUserComponent} from "./list/user/table/table-user.component";
import {TablesTabletComponent} from "./list/tablet/tables-tablet-list/tables-tablet.component";
import {TabletComponent} from "./list/tablet/tablet.component";
import {TimeAgoComponent} from "./list/user/table/time.ago.component";
import {UserComponent} from "./list/user/user.component";
import {UserListComponent} from "./list/center/cards/user-list/user-list.component";
import {CenterComponent} from "./list/center/center.component";
import {NgSelectModule} from "@ng-select/ng-select";
import {TabletAssignCenterModalComponent} from "./modals/tablet/assign-center/tablet-assign-center-modal.component";
import {
  TabletAssignInternalIdentifierModalComponent
} from "./modals/tablet/assign-internal-identifier/tablet-assign-internal-identifier-modal.component";
import {ArchiveUserModalComponent} from "./modals/user/archive-user/archive-user-modal.component";
import {RecoveryPhraseUserModalComponent} from "./modals/user/recovery-phrase/recovery-phrase-user-modal.component";
import {
  DeleteFacilitatorCenterRelationModalComponent
} from "./list/center-facilitator-relation/modal/delete-center-facilitator-relation-modal";
import { NumberDisplayComponent } from "./list/progress/number-display/number-display.component";
import { DescriptionUserModalComponent } from "./modals/user/description-user/description-user-modal.component";
import { UserFilterDropdownMenuComponent } from "./list/user/dropdown-menu/user-filter-dropdown-menu.component";

@NgModule({
  declarations: [
    TablesTabletComponent,
    TableUserComponent,
    CenterCardComponent,
    TabletComponent,
    CreateEditFacilitatorComponent,
    ProgressComponent,
    CreateEditCenterComponent,
    FacilitatorComponent,
    FacilitatorCardsComponent,
    FacilitatorCardComponent,
    TimeAgoComponent,
    UserListComponent,
    TableProgressComponent,
    ActivityFilterDropdownMenuComponent,
    HoverableBadge,
    CreateEditFacilitatorFormComponent,
    CreateCenterFormComponent,
    UserComponent,
    CreateCenterFacilitatorRelationComponent,
    CenterFacilitatorRelationTable,
    CreateCenterFacilitatorRelationFormComponent,
    CenterFacilitatorRelationComponent,
    CenterComponent,
    TabletAssignCenterModalComponent,
    TabletAssignInternalIdentifierModalComponent,
    ArchiveUserModalComponent,
    RecoveryPhraseUserModalComponent,
    DeleteFacilitatorCenterRelationModalComponent,
    NumberDisplayComponent,
    DescriptionUserModalComponent,
    UserFilterDropdownMenuComponent
  ],
  imports: [
    CommonModule,
    DropdownMenusModule,
    InlineSVGModule,
    NgApexchartsModule,
    NgbDropdownModule,
    RouterLink,
    RouterLinkActive,
    NgOptimizedImage,
    MatPaginator,
    MatIcon,
    CardsModule,
    NgbTooltip,
    MatProgressSpinner,
    MatButton,
    ExtrasModule,
    FormsModule,
    ReactiveFormsModule,
    MatSelect,
    ClipboardModule,
    MatIconModule,
    MatIconButton,
    MatFormField,
    MatOption,
    MatCheckbox,
    MatRadioGroup,
    MatRadioButton,
    SharedModule,
    WidgetsModule,
    RouterOutlet,
    NgSelectModule,
  ],
  exports: [
    TablesTabletComponent,
    TableUserComponent,
    TableProgressComponent,
    CreateEditFacilitatorFormComponent,
    CreateCenterFormComponent,
    CenterFacilitatorRelationTable,
    TimeAgoComponent,
    CenterCardComponent,
    ArchiveUserModalComponent,
    RecoveryPhraseUserModalComponent,
    TabletAssignCenterModalComponent,
    TabletAssignInternalIdentifierModalComponent,
    DescriptionUserModalComponent
  ]
})
export class MonitoringModule {
}
